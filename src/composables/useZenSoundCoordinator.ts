import { ref } from 'vue'
import { ZenLogger } from 'src/services/logger.service'
import { ZEN_CONFIG } from './zen.constants'

/**
 * Composable useZenSoundCoordinator
 * 
 * Coordina la reproducción de sonidos entre el temporizador y las notificaciones
 * para prevenir sonidos duplicados y manejar correctamente las transiciones
 * foreground/background.
 */
export function useZenSoundCoordinator() {
  // Estado compartido para coordinar sonidos
  const lastSoundPlayedBy = ref<'timer' | 'notification' | null>(null)
  const lastSoundTime = ref<number>(0)
  const soundCooldown = 1000 // 1 segundo de cooldown entre sonidos

  // Instancia compartida de Audio para mejor control
  let sharedAudioInstance: HTMLAudioElement | null = null

  /**
   * Reproducir sonido con coordinación
   */
  const playSound = (playedBy: 'timer' | 'notification', force = false): boolean => {
    const now = Date.now()
    
    // Verificar cooldown para prevenir sonidos rápidos consecutivos
    if (!force && now - lastSoundTime.value < soundCooldown) {
      ZenLogger.info(`Sonido omitido por cooldown (último sonido hace ${now - lastSoundTime.value}ms)`)
      return false
    }

    try {
      // Crear o reutilizar instancia de Audio
      if (!sharedAudioInstance) {
        sharedAudioInstance = new Audio(ZEN_CONFIG.SOUND_FILE)
        
        // Configurar eventos para limpieza
        sharedAudioInstance.addEventListener('ended', () => {
          ZenLogger.info('Sonido finalizado correctamente')
        })
        
        sharedAudioInstance.addEventListener('error', (e) => {
          ZenLogger.error('Error reproduciendo sonido', e)
          sharedAudioInstance = null // Forzar recreación en el próximo intento
        })
      }

      // Reiniciar el audio si ya se estaba reproduciendo
      sharedAudioInstance.currentTime = 0
      
      // Reproducir sonido
      const playPromise = sharedAudioInstance.play()
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Actualizar estado compartido
            lastSoundPlayedBy.value = playedBy
            lastSoundTime.value = now
            
            ZenLogger.info(`Sonido reproducido por: ${playedBy}`)
          })
          .catch(error => {
            ZenLogger.warn(`No se pudo reproducir sonido automáticamente (${playedBy})`, error)
            
            // En algunos navegadores, el autoplay puede ser bloqueado
            // Intentamos una vez más con interacción del usuario simulada
            if (error.name === 'NotAllowedError') {
              ZenLogger.info('Autoplay bloqueado, intentando con gesto del usuario...')
            }
          })
      }

      return true
    } catch (error) {
      ZenLogger.error(`Error crítico reproduciendo sonido (${playedBy})`, error)
      return false
    }
  }

  /**
   * Verificar si un sonido debería ser reproducido basado en el último sonido
   */
  const shouldPlaySound = (requestedBy: 'timer' | 'notification'): boolean => {
    const now = Date.now()
    
    // Si el último sonido fue hace menos del cooldown, omitir
    if (now - lastSoundTime.value < soundCooldown) {
      ZenLogger.info(`Sonido omitido: cooldown activo (${now - lastSoundTime.value}ms < ${soundCooldown}ms)`)
      return false
    }

    // Si el último sonido fue del mismo origen, permitir (podría ser un nuevo ciclo)
    if (lastSoundPlayedBy.value === requestedBy) {
      return true
    }

    // Si el último sonido fue del otro origen, verificar timing
    // Esto previene que timer y notificación suenen casi al mismo tiempo
    const timeSinceLastSound = now - lastSoundTime.value
    if (timeSinceLastSound < 500) { // 500ms de margen
      ZenLogger.info(`Sonido de ${requestedBy} omitido: sonido de ${lastSoundPlayedBy.value} hace ${timeSinceLastSound}ms`)
      return false
    }

    return true
  }

  /**
   * Forzar limpieza de la instancia de Audio
   */
  const cleanup = () => {
    if (sharedAudioInstance) {
      sharedAudioInstance.pause()
      sharedAudioInstance.currentTime = 0
      sharedAudioInstance = null
    }
    
    lastSoundPlayedBy.value = null
    lastSoundTime.value = 0
    
    ZenLogger.info('Coordinador de sonidos limpiado')
  }

  /**
   * Obtener información de depuración
   */
  const getDebugInfo = () => {
    return {
      lastSoundPlayedBy: lastSoundPlayedBy.value,
      lastSoundTime: lastSoundTime.value,
      timeSinceLastSound: Date.now() - lastSoundTime.value,
      hasAudioInstance: !!sharedAudioInstance
    }
  }

  return {
    playSound,
    shouldPlaySound,
    cleanup,
    getDebugInfo
  }
}