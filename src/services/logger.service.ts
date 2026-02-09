/**
 * ZenLoggerService - Sistema de Logging Profesional
 *
 * Centraliza el registro de eventos, advertencias y errores de toda la aplicación.
 * En el futuro, este servicio puede extenderse para enviar logs a servicios externos
 * como Sentry, Firebase Crashlytics o un servidor propio de auditoría.
 */

// Definición de niveles de severidad para el logging
export enum LogLevel {
    INFO = 'INFO',
    WARN = 'WARN',
    ERROR = 'ERROR',
    DEBUG = 'DEBUG'
}

class LoggerService {
    private isDevelopment = process.env.DEV;

    /**
     * Registra un mensaje de información.
     * Útil para rastrear el flujo normal de la aplicación (ej. inicio de temporizador).
     */
    info(message: string, context?: any) {
        this.log(LogLevel.INFO, message, context);
    }

    /**
     * Registra una advertencia.
     * Se usa para situaciones inusuales que no rompen la aplicación (ej. falta de audio).
     */
    warn(message: string, context?: any) {
        this.log(LogLevel.WARN, message, context);
    }

    /**
     * Registra un error crítico.
     * Debe usarse en bloques try-catch o fallos de hardware (vibración, permisos).
     */
    error(message: string, error?: any) {
        this.log(LogLevel.ERROR, message, error);
    }

    /**
     * Lógica interna de impresión y procesamiento.
     * Filtra los logs en producción si es necesario y añade metadatos temporales.
     */
    private log(level: LogLevel, message: string, data?: any) {
        const timestamp = new Date().toISOString();
        const formattedMessage = `[${timestamp}] [${level}]: ${message}`;

        if (this.isDevelopment) {
            switch (level) {
                case LogLevel.INFO:
                    console.info(formattedMessage, data || '');
                    break;
                case LogLevel.WARN:
                    console.warn(formattedMessage, data || '');
                    break;
                case LogLevel.ERROR:
                    console.error(formattedMessage, data || '');
                    break;
                default:
                    console.log(formattedMessage, data || '');
            }
        } else {
            // En PRODUCCIÓN: Aquí podrías enviar el error a una API externa o guardarlo en local
            if (level === LogLevel.ERROR) {
                // Ejemplo: enviarAAnaliticas(formattedMessage, data);
            }
        }
    }
}

// Exportamos una única instancia (Singleton) para asegurar consistencia en toda la app
export const ZenLogger = new LoggerService();
