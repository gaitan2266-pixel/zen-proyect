/**
 * ZenStorage - Servicio de Persistencia
 *
 * Gestiona el guardado y recuperación de preferencias del usuario (Tema, Idioma, Configuración de Tiempo)
 * utilizando el localStorage del navegador/dispositivo.
 */

// Claves de almacenamiento
const STORAGE_KEYS = {
    THEME_MODE: 'zen_theme_mode', // 'light' | 'dark' | 'system'
    LOCALE: 'zen_locale',         // 'es', 'en', 'zh', 'hi'
    TIMER_DURATION: 'zen_duration', // número en minutos
    NOTIFICATIONS_ENABLED: 'zen_notifications_enabled', // 'true' | 'false'
    SOUNDS_ENABLED: 'zen_sounds_enabled' // 'true' | 'false'
};

// Tipos de tema disponibles
export type ThemeMode = 'light' | 'dark' | 'system';

export const ZenStorage = {
    /**
     * Guarda la preferencia del tema.
     */
    setThemeMode(mode: ThemeMode) {
        localStorage.setItem(STORAGE_KEYS.THEME_MODE, mode);
    },

    /**
     * Recupera la preferencia del tema.
     * @returns {ThemeMode | null} Modo de tema si existe, null si es la primera vez.
     */
    getThemeMode(): ThemeMode | null {
        const value = localStorage.getItem(STORAGE_KEYS.THEME_MODE);
        if (value === 'light' || value === 'dark' || value === 'system') {
            return value as ThemeMode;
        }
        return null;
    },

    /**
     * @deprecated Usar setThemeMode en su lugar
     */
    setDarkTheme(isDark: boolean) {
        this.setThemeMode(isDark ? 'dark' : 'light');
    },

    /**
     * @deprecated Usar getThemeMode en su lugar
     */
    getDarkTheme(): boolean | null {
        const mode = this.getThemeMode();
        if (mode === 'light') return false;
        if (mode === 'dark') return true;
        return null;
    },

    /**
     * Guarda el idioma seleccionado.
     */
    setLocale(locale: string) {
        localStorage.setItem(STORAGE_KEYS.LOCALE, locale);
    },

    /**
     * Recupera el idioma guardado.
     */
    getLocale(): string | null {
        return localStorage.getItem(STORAGE_KEYS.LOCALE);
    },

    /**
     * Guarda la duración del temporizador en minutos.
     */
    setTimerDuration(minutes: number) {
        localStorage.setItem(STORAGE_KEYS.TIMER_DURATION, String(minutes));
    },

    /**
     * Recupera la duración del temporizador guardada.
     * @returns {number | null} Duración en minutos si existe, null si es la primera vez.
     */
    getTimerDuration(): number | null {
        const value = localStorage.getItem(STORAGE_KEYS.TIMER_DURATION);
        if (value === null) return null;
        const minutes = parseInt(value, 10);
        return isNaN(minutes) ? null : minutes;
    },

    /**
     * Guarda el estado de las notificaciones.
     */
    setNotificationsEnabled(enabled: boolean) {
        localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED, String(enabled));
    },

    /**
     * Recupera el estado de las notificaciones.
     * @returns {boolean} true si están habilitadas, false si no. Por defecto: true.
     */
    getNotificationsEnabled(): boolean {
        const value = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED);
        if (value === null) return true; // Por defecto activadas
        return value === 'true';
    },

    /**
     * Guarda el estado de los sonidos.
     */
    setSoundsEnabled(enabled: boolean) {
        localStorage.setItem(STORAGE_KEYS.SOUNDS_ENABLED, String(enabled));
    },

    /**
     * Recupera el estado de los sonidos.
     * @returns {boolean} true si están habilitados, false si no. Por defecto: true.
     */
    getSoundsEnabled(): boolean {
        const value = localStorage.getItem(STORAGE_KEYS.SOUNDS_ENABLED);
        if (value === null) return true; // Por defecto activados
        return value === 'true';
    }
};
