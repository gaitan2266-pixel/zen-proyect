import { boot } from 'quasar/wrappers';
import { ZenLogger } from 'src/services/logger.service';

/**
 * Boot de Manejo de Errores Global
 *
 * Este archivo configura los hooks de Vue y del navegador para capturar
 * cualquier error que no haya sido atrapado explícitamente en el código.
 * Actúa como una red de seguridad final.
 */
export default boot(({ app }) => {
    /**
     * Captura errores ocurridos durante el renderizado de Vue o
     * en los componentes hijos.
     */
    app.config.errorHandler = (err, instance, info) => {
        ZenLogger.error('Excepción global de Vue capturada', {
            error: err,
            component: instance?.$options?.name,
            trace: info
        });

        // Opcional: Mostrar una notificación elegante al usuario si el error es grave
        // El $q de Quasar no está disponible aquí directamente, pero se podría inyectar
    };

    /**
     * Captura errores en el navegador o en el entorno nativo
     */
    window.onerror = (message, source, lineno, colno, error) => {
        ZenLogger.error('Error de Window capturado', {
            message,
            source,
            lineno,
            error
        });
    };

    /**
     * Captura promesas (async/await) rechazadas que no tienen un bloque .catch()
     */
    window.onunhandledrejection = (event) => {
        ZenLogger.error('Promesa rechazada no manejada', event.reason);
    };
});
