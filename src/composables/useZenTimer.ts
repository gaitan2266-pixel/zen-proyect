import { ref, computed, type Ref, onMounted, onBeforeUnmount } from 'vue';
import { Haptics } from '@capacitor/haptics';
import { useZenNotifications } from './useZenNotifications';
import { useZenAppState } from './useZenAppState';
import { useZenSoundCoordinator } from './useZenSoundCoordinator';
import { ZEN_CONFIG } from './zen.constants';
import { ZenLogger } from 'src/services/logger.service';
import { ZenStorage } from 'src/services/storage.service';

/**
 * Composable useZenTimer
 *
 * Orquesta toda la lógica del cronómetro, el ritmo de respiración y la retroalimentación háptica.
 * Incluye mecanismos de sincronización temporal para mantener la precisión tras el background.
 */
export function useZenTimer(
    notificationsEnabledRef: Ref<boolean> = ref(true), 
    timerSoundsEnabledRef: Ref<boolean> = ref(true),
    notificationSoundsEnabledRef: Ref<boolean> = ref(true)
) {
    const { scheduleZenNotifications, cancelZenNotifications, cancelNextNotification } = useZenNotifications();
    const { getIsAppInForeground, waitForForeground } = useZenAppState();
    const { playSound, shouldPlaySound } = useZenSoundCoordinator();

    // Obtener duración guardada o usar valor por defecto
    const duracionGuardada = ZenStorage.getTimerDuration();
    const duracionInicial = duracionGuardada !== null ? duracionGuardada : ZEN_CONFIG.DEFAULT_TIMER_MIN;

    /** Tiempo configurado por el usuario para cada ciclo (en segundos). */
    const tiempoTotal = ref(duracionInicial * 60);

    /** Segundos restantes en el ciclo actual. */
    const tiempoRestante = ref(duracionInicial * 60);

    /** Indica si el cronómetro está activo. */
    const corriendo = ref(false);

    /** Indica si el usuario está actualmente en la fase activa de respiración (6 seg). */
    const esFaseRespiracion = ref(false);

    /** Marca de tiempo (timestamp) de cuándo inició el ciclo actual. Vital para sincronización. */
    const horaInicio = ref<number | null>(null);

    /** Controla si el temporizador debe reproducir sonidos (basado en estado de la app) */
    const shouldPlayTimerSounds = ref(true);

    /** Referencia al timeout de JavaScript. */
    let intervalo: ReturnType<typeof setTimeout> | undefined;
    
    /** Última actualización del temporizador (para cálculo preciso). */
    let ultimaActualizacion: number = 0;

    /**
     * Computed: Retorna el tiempo restante en formato legible MM:SS.
     */
    const tiempoFormateado = computed(() => {
        const minutos = Math.floor(tiempoRestante.value / 60).toString().padStart(2, "0");
        const segundos = (tiempoRestante.value % 60).toString().padStart(2, "0");
        return `${minutos}:${segundos}`;
    });

    /**
     * Activa el feedback físico (vibración) y sonoro (audio drop).
     * Solo garantizado en Foreground (primer plano).
     * @async
     */
    const activarVibracion = async () => {
        try {
            await Haptics.vibrate({ duration: ZEN_CONFIG.VIBRATION_DURATION });
            
            // Solo reproducir sonido si están habilitados Y la app está en primer plano
            // Esto previene sonidos duplicados cuando las notificaciones también suenan
            if (timerSoundsEnabledRef.value && shouldPlayTimerSounds.value) {
                // Usar el coordinador de sonidos para prevenir duplicados
                if (shouldPlaySound('timer')) {
                    const soundPlayed = playSound('timer')
                    
                    if (soundPlayed) {
                        // Cancelar la próxima notificación para prevenir sonido duplicado
                        // Solo si las notificaciones están habilitadas
                        if (notificationsEnabledRef.value) {
                            await cancelNextNotification();
                        }
                        
                        ZenLogger.info('Sonido del temporizador reproducido (app en primer plano)');
                    } else {
                        ZenLogger.info('Sonido del temporizador coordinado y omitido');
                    }
                } else {
                    ZenLogger.info('Sonido del temporizador omitido por coordinación');
                }
            } else if (timerSoundsEnabledRef.value && !shouldPlayTimerSounds.value) {
                ZenLogger.info('Sonido del temporizador omitido (app en segundo plano)');
            }
        } catch (error) {
            ZenLogger.error('Fallo al intentar activar la vibración háptica', error);
        }
    };

    /**
     * Inicia la ejecución del cronómetro localmente y programa las notificaciones nativas.
     */
    const iniciarCronometro = () => {
        ZenLogger.info('Iniciando temporizador de respiración');
        const timestampInicio = Date.now();
        horaInicio.value = timestampInicio;
        
        // Solo programar notificaciones si están habilitadas
        if (notificationsEnabledRef.value) {
            scheduleZenNotifications(tiempoTotal.value, notificationSoundsEnabledRef.value, timestampInicio);
        }

        // Sistema de temporizador preciso basado en timestamp
        ultimaActualizacion = timestampInicio;
        
        const actualizarTemporizador = () => {
            if (!corriendo.value || esFaseRespiracion.value) {
                return; // Detener si no está corriendo o está en fase de respiración
            }

            const ahora = Date.now();
            const tiempoTranscurrido = Math.floor((ahora - ultimaActualizacion) / 1000);
            
            if (tiempoTranscurrido >= 1) {
                // Actualizar el tiempo restante
                tiempoRestante.value = Math.max(0, tiempoRestante.value - tiempoTranscurrido);
                ultimaActualizacion = ahora;
                
                if (tiempoRestante.value <= 0) {
                    // LLEGADA A 0: Iniciar secuencia de 6 segundos
                    // Primero establecer la fase de respiración para prevenir ejecuciones múltiples
                    esFaseRespiracion.value = true;
                    activarVibracion();
                    ejecutarFaseRespiracion();
                    return;
                }
            }
            
            // Programar próxima actualización (usamos setTimeout para mejor precisión que setInterval)
            intervalo = setTimeout(actualizarTemporizador, 100 - (ahora % 100)); // Sincronizar con múltiplos de 100ms
        };

        // Iniciar el ciclo de actualización
        intervalo = setTimeout(actualizarTemporizador, 1000 - (timestampInicio % 1000)); // Sincronizar con el segundo
    };

    /**
     * Maneja la transición de respiración de 6 segundos (Inhalar/Exhalar)
     */
    const ejecutarFaseRespiracion = () => {
        // esFaseRespiracion.value ya se estableció en true antes de llamar esta función

        // Esperamos 6 segundos (duración de la animación visual)
        setTimeout(() => {
            esFaseRespiracion.value = false;
            tiempoRestante.value = tiempoTotal.value;
            horaInicio.value = Date.now();
            
            // Reprogramar notificaciones para el próximo ciclo si están habilitadas
            if (notificationsEnabledRef.value) {
                scheduleZenNotifications(tiempoTotal.value, notificationSoundsEnabledRef.value, horaInicio.value);
                ZenLogger.info('Sesión de respiración completada, reiniciando ciclo y notificaciones');
            } else {
                ZenLogger.info('Sesión de respiración completada, reiniciando ciclo (notificaciones deshabilitadas)');
            }
            
            // IMPORTANTE: Reiniciar el temporizador después de la fase de respiración
            reiniciarCicloTemporizador();
        }, 6000);
    };

    /**
     * Detiene el intervalo local y cancela cualquier notificación futura programada.
     */
    const detenerCronometro = () => {
        ZenLogger.info('Temporizador detenido por el usuario');
        cancelZenNotifications();
        esFaseRespiracion.value = false;
        ultimaActualizacion = 0;
        if (intervalo) {
            clearTimeout(intervalo);
            intervalo = undefined;
        }
    };

    /**
     * Alterna entre los estados de ejecución y pausa.
     */
    const toggleCronometro = () => {
        if (corriendo.value) {
            detenerCronometro();
        } else {
            iniciarCronometro();
        }
        corriendo.value = !corriendo.value;
    };

    /**
     * Reinicia el ciclo actual desde cero.
     */
    const reiniciarCronometro = () => {
        ZenLogger.info('Reinicio manual del temporizador solicitado');
        detenerCronometro();
        tiempoRestante.value = tiempoTotal.value;
        iniciarCronometro();
        corriendo.value = true;
    };

    /**
     * Reinicia el ciclo del temporizador después de una pausa o fase de respiración
     */
    const reiniciarCicloTemporizador = () => {
        if (corriendo.value && intervalo) {
            clearTimeout(intervalo);
            // Reiniciar el ciclo de actualización del temporizador
            ultimaActualizacion = Date.now();
            const cicloTemporizador = () => {
                if (!corriendo.value || esFaseRespiracion.value) {
                    return;
                }

                const ahora = Date.now();
                const tiempoTranscurrido = Math.floor((ahora - ultimaActualizacion) / 1000);
                
                if (tiempoTranscurrido >= 1) {
                    tiempoRestante.value = Math.max(0, tiempoRestante.value - tiempoTranscurrido);
                    ultimaActualizacion = ahora;
                    
                    if (tiempoRestante.value <= 0) {
                        // LLEGADA A 0: Iniciar secuencia de 6 segundos
                        esFaseRespiracion.value = true;
                        activarVibracion();
                        ejecutarFaseRespiracion();
                        return;
                    }
                }
                
                intervalo = setTimeout(cicloTemporizador, 100 - (ahora % 100));
            };
            
            intervalo = setTimeout(cicloTemporizador, 1000 - (Date.now() % 1000));
        }
    };

    /**
     * Mecanismo de Sincronización Post-Background.
     */
    const sincronizarTrasBackground = () => {
        if (corriendo.value && horaInicio.value) {
            const ahora = Date.now();
            const tiempoPasado = Math.floor((ahora - horaInicio.value) / 1000);

            // Si el tiempo pasado es mayor al ciclo, recalculamos
            const residueuo = tiempoPasado % (tiempoTotal.value + 6); // +6 por la fase de respiración

            if (residueuo >= tiempoTotal.value) {
                // Estábamos en fase de respiración al volver
                esFaseRespiracion.value = true;
                const tiempoEnRespiracion = residueuo - tiempoTotal.value;
                setTimeout(() => {
                    esFaseRespiracion.value = false;
                    tiempoRestante.value = tiempoTotal.value;
                    horaInicio.value = Date.now();
                    
                    // Re-programar notificaciones después de completar la fase de respiración
                    if (notificationsEnabledRef.value) {
                        scheduleZenNotifications(tiempoTotal.value, notificationSoundsEnabledRef.value, horaInicio.value);
                        ZenLogger.info('Sincronización completada: fase de respiración finalizada, notificaciones reprogramadas');
                    }
                    
                    // IMPORTANTE: Reiniciar el temporizador después de la fase de respiración
                    reiniciarCicloTemporizador();
                }, (6 - tiempoEnRespiracion) * 1000);
            } else {
                tiempoRestante.value = tiempoTotal.value - residueuo;
                esFaseRespiracion.value = false;
                
                // Re-programar notificaciones con el tiempo restante actualizado
                if (notificationsEnabledRef.value) {
                    scheduleZenNotifications(tiempoTotal.value, notificationSoundsEnabledRef.value, ahora - (residueuo * 1000));
                    ZenLogger.info('Sincronización completada: tiempo restante ajustado, notificaciones reprogramadas');
                }
                
                // IMPORTANTE: Reiniciar el temporizador después de la sincronización
                reiniciarCicloTemporizador();
            }
            ZenLogger.info('Sincronización horaria completada tras cambio de estado de la app');
        }
    };

    /**
     * Actualiza el estado de reproducción de sonidos basado en el estado de la app
     */
    const updateSoundPlaybackState = () => {
        const isForeground = getIsAppInForeground()
        shouldPlayTimerSounds.value = isForeground
        
        ZenLogger.info(`Estado de reproducción de sonidos actualizado: ${isForeground ? 'foreground (sonidos ON)' : 'background (sonidos OFF)'}`)
    }

    /**
     * Inicializar listeners de estado de la app
     */
    const initAppStateListeners = () => {
        // Escuchar cambios en el estado de la app
        window.addEventListener('zen:appStateChange', (event: any) => {
            const { isActive } = event.detail
            shouldPlayTimerSounds.value = isActive
            
            if (isActive) {
                ZenLogger.info('App volvió al primer plano - sonidos del temporizador habilitados')
            } else {
                ZenLogger.info('App fue a segundo plano - sonidos del temporizador deshabilitados')
            }
        })
        
        // Estado inicial
        updateSoundPlaybackState()
    }

    // Inicializar listeners al montar
    onMounted(() => {
        initAppStateListeners()
    })

    // Limpiar listeners al desmontar
    onBeforeUnmount(() => {
        window.removeEventListener('zen:appStateChange', updateSoundPlaybackState as any)
    })

    return {
        tiempoTotal,
        tiempoRestante,
        corriendo,
        esFaseRespiracion,
        tiempoFormateado,
        toggleCronometro,
        reiniciarCronometro,
        detenerCronometro,
        sincronizarTrasBackground,
        horaInicio,
        shouldPlayTimerSounds
    };
}
