import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';
import { ZEN_CONFIG } from './zen.constants';
import { useI18n } from 'vue-i18n';
import { ZenLogger } from 'src/services/logger.service';
import { useZenAppState } from './useZenAppState';
import { useZenSoundCoordinator } from './useZenSoundCoordinator';

/**
 * Composable useZenNotifications
 *
 * Gestiona el sistema de notificaciones nativas de la aplicación.
 * Es responsable de la comunicación con el hardware del dispositivo para
 * programar alertas que funcionen incluso si la app está cerrada o en segundo plano.
 */
export function useZenNotifications() {
  const { t } = useI18n();
  const { getIsAppInForeground } = useZenAppState();
  const { playSound, shouldPlaySound } = useZenSoundCoordinator();

  // Verificar si estamos en una plataforma nativa o web
  const isNative = Capacitor.isNativePlatform();
  
  // Almacenar IDs de notificaciones web para poder cancelarlas
  const webNotificationIds = new Set<number>();

  /**
   * Funciones para notificaciones web
   */
  const webNotifications = {
    /**
     * Verifica si el navegador soporta notificaciones
     */
    isSupported: () => {
      return 'Notification' in window && 'serviceWorker' in navigator;
    },

    /**
     * Solicita permisos para notificaciones web
     */
    requestPermission: async (): Promise<boolean> => {
      if (!webNotifications.isSupported()) {
        ZenLogger.warn('Notificaciones web no soportadas en este navegador');
        return false;
      }

      try {
        const permission = await Notification.requestPermission();
        return permission === 'granted';
      } catch (error) {
        ZenLogger.error('Error solicitando permisos de notificación web', error);
        return false;
      }
    },

    /**
     * Programa una notificación web
     */
    schedule: async (id: number, title: string, body: string, scheduleAt: Date, soundEnabled: boolean) => {
      if (!webNotifications.isSupported()) {
        return false;
      }

      try {
        // Calcular el tiempo hasta la notificación
        const now = Date.now();
        const scheduleTime = scheduleAt.getTime();
        const delay = Math.max(0, scheduleTime - now);

        if (delay > 0) {
          setTimeout(() => {
            const notification = new Notification(title, {
              body,
              icon: '/icons/icon-128x128.png',
              badge: '/icons/icon-72x72.png',
              tag: `zendrop-${id}`,
              requireInteraction: true,
              silent: !soundEnabled
            });

            notification.onclick = () => {
              window.focus();
              notification.close();
            };

            // Reproducir sonido solo si está habilitado Y la app NO está en primer plano
            // Esto previene sonido duplicado (temporizador + notificación)
            if (soundEnabled && !getIsAppInForeground()) {
              // Usar el coordinador de sonidos para prevenir duplicados
              if (shouldPlaySound('notification')) {
                const soundPlayed = playSound('notification')
                if (soundPlayed) {
                  ZenLogger.info('Sonido de notificación web reproducido (app en segundo plano)');
                } else {
                  ZenLogger.info('Sonido de notificación web coordinado y omitido');
                }
              } else {
                ZenLogger.info('Sonido de notificación web omitido por coordinación');
              }
            } else if (soundEnabled) {
              ZenLogger.info('Sonido de notificación web omitido (app en primer plano)');
            }

            ZenLogger.info(`Notificación web mostrada: ${title}`);
          }, delay);

          webNotificationIds.add(id);
          return true;
        }
      } catch (error) {
        ZenLogger.error('Error programando notificación web', error);
      }
      return false;
    },

    /**
     * Cancela todas las notificaciones web programadas
     */
    cancelAll: () => {
      webNotificationIds.clear();
      // Las notificaciones web programadas con setTimeout no se pueden cancelar fácilmente
      // pero limpiamos el registro
      ZenLogger.info('Registro de notificaciones web limpiado');
    },

    /**
     * Verifica permisos actuales
     */
    checkPermission: (): boolean => {
      if (!webNotifications.isSupported()) {
        return false;
      }
      return Notification.permission === 'granted';
    }
  };

  /**
   * Crea el canal de notificación requerido por Android (SDK 26+).
   * Define la importancia, el sonido y la visibilidad de las alertas a nivel de sistema.
   * @async
   */
  const createZenChannel = async () => {
    // Solo crear canal en plataformas nativas
    if (!isNative) {
      ZenLogger.info('Skipping channel creation on web platform');
      return;
    }

    try {
      await LocalNotifications.createChannel({
        id: ZEN_CONFIG.NOTIFICATION_CHANNEL_ID,
        name: ZEN_CONFIG.NOTIFICATION_CHANNEL_NAME,
        description: t('timer.breathe_body'),
        importance: 5, // Importancia máxima para permitir pop-ups y sonido
        visibility: 1,
        vibration: true,
        sound: ZEN_CONFIG.NOTIFICATION_SOUND
      });
      ZenLogger.info('Canal de notificación creado exitosamente');
    } catch (e) {
      ZenLogger.error('Error creando canal de notificación', e);
    }
  };

  /**
   * Programa una ráfaga de notificaciones futuras.
   * Por qué es necesario: Los SO móviles suelen pausar el JavaScript en segundo plano.
   * Programar alertas futuras garantiza que el dispositivo vibre y suene aunque la app no esté ejecutándose.
   * @param {number} tiempoTotal - El intervalo en segundos entre cada respiración (sin incluir los 6 segundos de fase de respiración).
   * @param {boolean} soundsEnabled - Si los sonidos están habilitados (true por defecto).
   * @param {number} timestampInicio - Timestamp opcional para sincronización precisa con el temporizador.
   * @async
   */
  const scheduleZenNotifications = async (tiempoTotal: number, soundsEnabled = true, timestampInicio?: number) => {
    try {
      const ahora = timestampInicio || Date.now();
      const cicloCompleto = tiempoTotal + 6;

      if (isNative) {
        // Plataforma nativa: usar Capacitor LocalNotifications
        await scheduleNativeNotifications(tiempoTotal, soundsEnabled, ahora, cicloCompleto);
      } else {
        // Plataforma web: usar Web Notifications API
        await scheduleWebNotifications(tiempoTotal, soundsEnabled, ahora, cicloCompleto);
      }

      ZenLogger.info(`${ZEN_CONFIG.NOTIFICATION_COUNT} notificaciones programadas (ciclo: ${cicloCompleto}s, sonidos: ${soundsEnabled ? 'on' : 'off'}, plataforma: ${isNative ? 'nativa' : 'web'})`);
    } catch (error) {
      ZenLogger.error('Error programando notificaciones', error);
    }
  };

  /**
   * Programa notificaciones para plataformas nativas (Android/iOS)
   */
  const scheduleNativeNotifications = async (tiempoTotal: number, soundsEnabled: boolean, ahora: number, cicloCompleto: number) => {
    // Limpiar cualquier alerta pendiente antes de programar nuevas
    const pending = await LocalNotifications.getPending();
    if (pending.notifications && pending.notifications.length > 0) {
      await LocalNotifications.cancel(pending);
    }

    const notificaciones = [];

    // Programamos una ráfaga definida en ZEN_CONFIG
    for (let i = 1; i <= ZEN_CONFIG.NOTIFICATION_COUNT; i++) {
      const momento = new Date(ahora + (cicloCompleto * 1000 * i));
      const notification: any = {
        id: i,
        title: t('timer.breathe_title'),
        body: t('timer.breathe_body'),
        schedule: {
          at: momento,
          allowWhileIdle: true // Crucial: Permite que el aviso despierte al dispositivo
        },
        channelId: ZEN_CONFIG.NOTIFICATION_CHANNEL_ID,
        priority: 2, // Prioridad MAX para evitar restricciones de batería
        extra: null
      };

      // Solo agregar sonido si está habilitado
      if (soundsEnabled) {
        notification.sound = ZEN_CONFIG.NOTIFICATION_SOUND;
      }

      notificaciones.push(notification);
    }

    await LocalNotifications.schedule({ notifications: notificaciones });
  };

  /**
   * Programa notificaciones para plataforma web
   */
  const scheduleWebNotifications = async (tiempoTotal: number, soundsEnabled: boolean, ahora: number, cicloCompleto: number) => {
    // Limpiar notificaciones web previas
    webNotifications.cancelAll();

    // Verificar permisos para notificaciones web
    const hasPermission = webNotifications.checkPermission();
    if (!hasPermission) {
      ZenLogger.warn('Permisos de notificación web no concedidos. Solicitando...');
      const granted = await webNotifications.requestPermission();
      if (!granted) {
        ZenLogger.error('Permisos de notificación web denegados por el usuario');
        return;
      }
    }

        // Programar notificaciones web con mejor sincronización
        let scheduledCount = 0;
        for (let i = 1; i <= ZEN_CONFIG.NOTIFICATION_COUNT; i++) {
          const momento = new Date(ahora + (cicloCompleto * 1000 * i));
          
          // Mejorar sincronización: ajustar para que coincida con el temporizador
          // El temporizador usa Date.now() como referencia, así que usamos la misma
          const ahoraAjustado = Date.now();
          const momentoAjustado = new Date(momento.getTime() + (ahoraAjustado - ahora));
          
          const scheduled = await webNotifications.schedule(
            i,
            t('timer.breathe_title'),
            t('timer.breathe_body'),
            momentoAjustado,
            soundsEnabled
          );
          
          if (scheduled) {
            scheduledCount++;
          }
        }

    if (scheduledCount > 0) {
      ZenLogger.info(`${scheduledCount} notificaciones web programadas exitosamente`);
    }
  };

  /**
   * Cancela de forma inmediata todas las notificaciones pendientes en el sistema.
   * @async
   */
  const cancelZenNotifications = async () => {
    try {
      if (isNative) {
        // Cancelar notificaciones nativas
        const pending = await LocalNotifications.getPending();
        if (pending.notifications.length > 0) {
          await LocalNotifications.cancel(pending);
          ZenLogger.info('Notificaciones nativas pendientes canceladas');
        }
      } else {
        // Cancelar notificaciones web
        webNotifications.cancelAll();
        ZenLogger.info('Notificaciones web canceladas');
      }
    } catch (error) {
      ZenLogger.error('Error al intentar cancelar notificaciones', error);
    }
  };

  /**
   * Cancela solo la próxima notificación (para prevenir sonido duplicado)
   * @async
   */
  const cancelNextNotification = async () => {
    try {
      if (isNative) {
        // Para nativo: cancelar la notificación con ID 1 (la próxima)
        const pending = await LocalNotifications.getPending();
        const nextNotification = pending.notifications.find(n => n.id === 1);
        if (nextNotification) {
          await LocalNotifications.cancel({ notifications: [nextNotification] });
          ZenLogger.info('Próxima notificación nativa cancelada (prevención de sonido duplicado)');
        }
      } else {
        // Para web: cancelar la notificación con ID 1
        webNotificationIds.delete(1);
        ZenLogger.info('Próxima notificación web marcada para cancelación');
      }
    } catch (error) {
      ZenLogger.error('Error al intentar cancelar próxima notificación', error);
    }
  };

  /**
   * Verifica y solicita permisos para mostrar notificaciones.
   * Vital para Android 13+ y todos los sistemas iOS.
   * @returns {Promise<boolean>} Verdadero si los permisos fueron concedidos.
   * @async
   */
  const requestZenPermissions = async () => {
    try {
      if (isNative) {
        // Permisos para plataformas nativas
        let status = await LocalNotifications.checkPermissions();
        if (status.display !== 'granted') {
          status = await LocalNotifications.requestPermissions();
        }
        return status.display === 'granted';
      } else {
        // Permisos para plataforma web
        return await webNotifications.requestPermission();
      }
    } catch (e) {
      ZenLogger.error('Fallo crítico al solicitar permisos de notificación', e);
      return false;
    }
  };

  /**
   * Verifica el estado actual de los permisos de notificación
   */
  const checkNotificationPermission = (): boolean => {
    if (isNative) {
      // Para nativo, asumimos que los permisos se manejan async
      // Retornamos true para no bloquear la UI
      return true;
    } else {
      return webNotifications.checkPermission();
    }
  };

  return {
    createZenChannel,
    scheduleZenNotifications,
    cancelZenNotifications,
    cancelNextNotification,
    requestZenPermissions,
    checkNotificationPermission
  };
}
