/**
 * ZenDrop - Constantes Globales del Sistema
 *
 * Este archivo actúa como la "fuente única de verdad" para todas las configuraciones
 * tácticas de la aplicación. Centralizar estos valores facilita el mantenimiento,
 * evita errores de escritura (typos) y permite cambios globales instantáneos.
 */

export const ZEN_CONFIG = {
    /**
     * Identificador único del canal de notificaciones para Android.
     * Cambiar este valor requeriría que el usuario reinstale o limpie caché para ver nuevos cambios de sonido.
     */
    NOTIFICATION_CHANNEL_ID: 'respiracion_water_channel',

    /** Nombre visible del canal en los ajustes del sistema Android. */
    NOTIFICATION_CHANNEL_NAME: 'ZenDrop - Recordatorios',

    /**
     * Cantidad de notificaciones programadas en el futuro.
     * 30 notificaciones aseguran el funcionamiento en segundo plano durante aproximadamente una hora
     * si el intervalo es de 2 minutos.
     */
    NOTIFICATION_COUNT: 30,

    /** Nombre del archivo de audio para las notificaciones (debe existir en /public). */
    NOTIFICATION_SOUND: 'drop.wav',

    /** Duración de la vibración háptica en milisegundos (3 segundos). */
    VIBRATION_DURATION: 3000,

    /** Archivo de audio para la retroalimentación inmediata en primer plano. */
    SOUND_FILE: 'drop.wav',

    /** Tiempo por defecto inicial del temporizador en minutos. */
    DEFAULT_TIMER_MIN: 2,

    /** Nombre comercial de la aplicación. */
    APP_NAME: 'ZenDrop'
};
