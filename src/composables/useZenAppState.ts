import { ref, onMounted, onBeforeUnmount } from 'vue'
import { App } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { ZenLogger } from 'src/services/logger.service'

/**
 * Composable useZenAppState
 * 
 * Centraliza la detección del estado de la aplicación (foreground/background)
 * y coordina la comunicación entre temporizador y notificaciones.
 */
export function useZenAppState() {
  const isAppInForeground = ref(true)
  const isNative = Capacitor.isNativePlatform()

  /**
   * Detectar si la app está en primer plano
   */
  const checkAppForeground = () => {
    if (isNative) {
      // Para nativo, usamos el listener de AppState
      return isAppInForeground.value
    } else {
      // Para web: verificar visibilidad de la página
      return document.visibilityState === 'visible'
    }
  }

  /**
   * Inicializar listeners de estado de la app
   */
  const initAppStateListeners = () => {
    // Listener para plataformas nativas
    if (isNative) {
      App.addListener('appStateChange', (state) => {
        const wasInForeground = isAppInForeground.value
        isAppInForeground.value = state.isActive
        
        ZenLogger.info(`App state changed: ${wasInForeground ? 'foreground' : 'background'} → ${state.isActive ? 'foreground' : 'background'}`)
        
        // Emitir evento personalizado para que otros componentes reaccionen
        window.dispatchEvent(new CustomEvent('zen:appStateChange', {
          detail: { isActive: state.isActive }
        }))
      })
    } else {
      // Listener para web
      const handleVisibilityChange = () => {
        const wasInForeground = isAppInForeground.value
        isAppInForeground.value = document.visibilityState === 'visible'
        
        ZenLogger.info(`Web visibility changed: ${wasInForeground ? 'foreground' : 'background'} → ${isAppInForeground.value ? 'foreground' : 'background'}`)
        
        // Emitir evento personalizado
        window.dispatchEvent(new CustomEvent('zen:appStateChange', {
          detail: { isActive: isAppInForeground.value }
        }))
      }
      
      document.addEventListener('visibilitychange', handleVisibilityChange)
      
      // Limpiar listener al desmontar
      onBeforeUnmount(() => {
        document.removeEventListener('visibilitychange', handleVisibilityChange)
      })
    }
  }

  /**
   * Verificar si la app está actualmente en primer plano
   */
  const getIsAppInForeground = () => {
    return checkAppForeground()
  }

  /**
   * Esperar a que la app vuelva al primer plano
   */
  const waitForForeground = (): Promise<void> => {
    return new Promise((resolve) => {
      if (getIsAppInForeground()) {
        resolve()
        return
      }
      
      const handler = () => {
        if (getIsAppInForeground()) {
          window.removeEventListener('zen:appStateChange', handler)
          resolve()
        }
      }
      
      window.addEventListener('zen:appStateChange', handler)
    })
  }

  /**
   * Esperar a que la app vaya a segundo plano
   */
  const waitForBackground = (): Promise<void> => {
    return new Promise((resolve) => {
      if (!getIsAppInForeground()) {
        resolve()
        return
      }
      
      const handler = () => {
        if (!getIsAppInForeground()) {
          window.removeEventListener('zen:appStateChange', handler)
          resolve()
        }
      }
      
      window.addEventListener('zen:appStateChange', handler)
    })
  }

  // Inicializar al montar
  onMounted(() => {
    initAppStateListeners()
    // Estado inicial
    isAppInForeground.value = checkAppForeground()
  })

  return {
    isAppInForeground,
    getIsAppInForeground,
    waitForForeground,
    waitForBackground
  }
}