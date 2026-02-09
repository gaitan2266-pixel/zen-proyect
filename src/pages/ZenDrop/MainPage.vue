<template>
  <q-layout view="hHh lpR fFf">
    <!-- Encabezado con Selectores de Configuración -->
    <q-header elevated>
      <q-toolbar class="row justify-end q-gutter-sm">
        <!-- Botón de Sonidos (Switch) -->
        <q-btn 
          flat 
          round 
          dense 
          :icon="soundsIcon"
          @click="toggleSounds"
          :color="soundsEnabled ? 'primary' : 'grey'"
        >
          <q-tooltip>
            {{ soundsButtonText }}
          </q-tooltip>
        </q-btn>

        <!-- Botón de Notificaciones (Switch) -->
        <q-btn 
          flat 
          round 
          dense 
          :icon="notificationsIcon"
          @click="toggleNotifications"
          :color="notificationsEnabled ? 'primary' : 'grey'"
        >
          <q-tooltip>
            {{ notificationsButtonText }}
          </q-tooltip>
        </q-btn>

        <!-- Selector de Idiomas Dinámico -->
        <q-btn flat round dense icon="language">
          <q-menu anchor="bottom right" self="top right">
            <q-list style="min-width: 150px">
              <q-item clickable v-close-popup @click="cambiarIdioma('es')">
                <q-item-section avatar><q-icon name="translate" size="xs" /></q-item-section>
                <q-item-section>Español</q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="cambiarIdioma('en')">
                <q-item-section avatar><q-icon name="translate" size="xs" /></q-item-section>
                <q-item-section>English</q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="cambiarIdioma('zh')">
                <q-item-section avatar><q-icon name="translate" size="xs" /></q-item-section>
                <q-item-section>中文 (Zhongwen)</q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="cambiarIdioma('hi')">
                <q-item-section avatar><q-icon name="translate" size="xs" /></q-item-section>
                <q-item-section>हिन्दी (Hindi)</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>

        <!-- Toggle Tema (Sistema/Claro/Oscuro) -->
        <q-btn flat round dense :icon="temaIcon" @click="toggleTema" />
      </q-toolbar>
    </q-header>

    <q-page-container>
      <div class="timer-container">
        <div class="timer-content">
          <!-- Componente Visual del Círculo Animado -->
          <BreatheCircle
            :displayTime="tiempoFormateado"
            :corriendo="corriendo"
            :esFaseRespiracion="esFaseRespiracion"
          />

          <!-- Orquestador de Botones de Control -->
          <TimerControls
            :corriendo="corriendo"
            @toggle="toggleCronometro"
            @reset="reiniciarCronometro"
            @settings="mostrarConfiguracion"
          />
        </div>
      </div>

      <!-- Diálogo Independiente de Configuración -->
      <SettingsDialog
        v-model="mostrarDialogo"
        :tiempoActualMin="tiempoTotal / 60"
        @apply="aplicarConfiguracion"
        @test-permissions="probarPermisos"
      />
    </q-page-container>

    <!-- Footer: Información de marca y soporte -->
    <q-footer class="text-center">
      <div class="row justify-center items-center q-pa-sm q-pa-md-md q-col-gutter-sm">
        <div class="col-12 col-sm-auto text-caption text-sm-body2">
          {{ $t('app.copyright') }}
        </div>
        <div class="col-12 col-sm-auto">
          <q-btn
            :label="$t('actions.coffee')"
            color="blue"
            @click="abrirEnlace"
            :size="$q.screen.lt.sm ? 'sm' : 'md'"
            no-caps
            unelevated
          />
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script lang="ts">
/**
 * ZenDrop - Página Principal (MainPage)
 *
 * Este es el orquestador central de la aplicación.
 * Su responsabilidad es ensamblar los componentes visuales y conectar
 * la lógica del temporizador con los eventos de la interfaz de usuario.
 */
import { defineComponent, ref, onMounted, onBeforeUnmount, watch, computed } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";

// Importación de Componentes Modulares
import BreatheCircle from "src/components/ZenDrop/BreatheCircle.vue";
import TimerControls from "src/components/ZenDrop/TimerControls.vue";
import SettingsDialog from "src/components/ZenDrop/SettingsDialog.vue";

// Importación de Lógica Modular (Composables)
import { useZenTimer } from "src/composables/useZenTimer";
import { useZenNotifications } from "src/composables/useZenNotifications";
import { useZenAppState } from "src/composables/useZenAppState";
import { ZEN_CONFIG } from "src/composables/zen.constants";
import { ZenStorage, type ThemeMode } from "src/services/storage.service";

export default defineComponent({
  name: "MainPage",
  components: {
    BreatheCircle,
    TimerControls,
    SettingsDialog
  },
  setup() {
    const $q = useQuasar();
    const { t, locale } = useI18n();
    const mostrarDialogo = ref(false);

    // Estado de notificaciones
    const notificationsEnabled = ref(ZenStorage.getNotificationsEnabled());
    
    // Estado de sonidos separados
    const timerSoundsEnabled = ref(ZenStorage.getSoundsEnabled());
    const notificationSoundsEnabled = ref(ZenStorage.getSoundsEnabled());

    // Estado de permisos de notificaciones web
    const webNotificationsSupported = ref(false);
    const webNotificationsPermission = ref(false);

    // Inyectamos la lógica modular del temporizador
    const {
      tiempoTotal,
      tiempoRestante,
      corriendo,
      esFaseRespiracion,
      tiempoFormateado,
      toggleCronometro,
      reiniciarCronometro,
      detenerCronometro,
      sincronizarTrasBackground,
      horaInicio
    } = useZenTimer(notificationsEnabled, timerSoundsEnabled, notificationSoundsEnabled);

    // Inyectamos la lógica modular de notificaciones
    const {
      createZenChannel,
      requestZenPermissions,
      scheduleZenNotifications,
      cancelNextNotification,
      checkNotificationPermission
    } = useZenNotifications();

    // Inyectamos la lógica modular de estado de la app
    const { isAppInForeground } = useZenAppState();

    /**
     * Sincroniza dinámicamente el color del texto del timer con el tema activo.
     */
    watch(() => $q.dark.isActive, (isDark) => {
      document.documentElement.style.setProperty('--timer-display-color', isDark ? '#ffffff' : '#000000');
    }, { immediate: true });

    /** Estado del tema seleccionado por el usuario */
    const temaSeleccionado = ref<ThemeMode>('system');

    /**
     * Detecta si el sistema operativo está en modo oscuro
     */
    const isSystemDark = computed(() => {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    /**
     * Aplica el tema basado en la selección del usuario
     */
    const aplicarTema = (tema: ThemeMode) => {
      temaSeleccionado.value = tema;
      ZenStorage.setThemeMode(tema);

      let shouldBeDark: boolean;
      if (tema === 'system') {
        shouldBeDark = isSystemDark.value;
      } else {
        shouldBeDark = tema === 'dark';
      }

      $q.dark.set(shouldBeDark);
    };

    /**
     * Cicla entre los tres modos de tema: system -> light -> dark -> system
     */
    const toggleTema = () => {
      const current = temaSeleccionado.value;
      let next: ThemeMode;
      
      if (current === 'system') {
        next = 'light';
      } else if (current === 'light') {
        next = 'dark';
      } else {
        next = 'system';
      }
      
      aplicarTema(next);
    };

    /**
     * Icono del botón de tema basado en el modo actual
     */
    const temaIcon = computed(() => {
      switch (temaSeleccionado.value) {
        case 'light': return 'light_mode';
        case 'dark': return 'dark_mode';
        case 'system': return 'brightness_auto';
        default: return 'brightness_auto';
      }
    });

    /**
     * Alterna el estado de las notificaciones
     */
    const toggleNotifications = async () => {
      const newState = !notificationsEnabled.value;
      
      // Si estamos activando notificaciones en web, verificar permisos
      if (newState && webNotificationsSupported.value && !webNotificationsPermission.value) {
        const { requestZenPermissions } = useZenNotifications();
        const granted = await requestZenPermissions();
        
        if (!granted) {
          $q.notify({
            message: t('notifications.web_permission_denied'),
            color: 'negative',
            icon: 'warning',
            timeout: 3000
          });
          return; // No activar notificaciones si permisos denegados
        }
        
        webNotificationsPermission.value = true;
      }
      
      notificationsEnabled.value = newState;
      ZenStorage.setNotificationsEnabled(newState);
      
      // Si el temporizador está corriendo y desactivamos notificaciones, cancelar las actuales
      if (corriendo.value && !newState) {
        const { cancelZenNotifications } = useZenNotifications();
        await cancelZenNotifications();
      }
      
      // Si el temporizador está corriendo y activamos notificaciones, programar nuevas
      if (corriendo.value && newState) {
        const { scheduleZenNotifications } = useZenNotifications();
        await scheduleZenNotifications(tiempoTotal.value, soundsEnabled.value, horaInicio.value);
      }
      
      // Mostrar feedback al usuario
      $q.notify({
        message: newState ? t('notifications.enabled') : t('notifications.disabled'),
        color: newState ? 'positive' : 'warning',
        icon: newState ? 'notifications_active' : 'notifications_off',
        timeout: 2000
      });
    };

    /**
     * Texto del botón de notificaciones
     */
    const notificationsButtonText = computed(() => {
      let text = notificationsEnabled.value 
        ? t('notifications.disable') 
        : t('notifications.enable');
      
      // Añadir información sobre estado web si aplica
      if (webNotificationsSupported.value && !webNotificationsPermission.value && !notificationsEnabled.value) {
        text += ' (Browser permission needed)';
      }
      
      return text;
    });

    /**
     * Icono del botón de notificaciones
     */
    const notificationsIcon = computed(() => {
      return notificationsEnabled.value 
        ? 'notifications_active' 
        : 'notifications_off';
    });

    /**
     * Alterna el estado de los sonidos (ambos: temporizador y notificaciones)
     */
    const toggleSounds = async () => {
      const newState = !timerSoundsEnabled.value;
      timerSoundsEnabled.value = newState;
      notificationSoundsEnabled.value = newState;
      ZenStorage.setSoundsEnabled(newState);
      
      // Si el temporizador está corriendo y las notificaciones están habilitadas,
      // reprogramar notificaciones con el nuevo estado de sonidos
      if (corriendo.value && notificationsEnabled.value) {
        const { scheduleZenNotifications, cancelZenNotifications } = useZenNotifications();
        
        // Cancelar notificaciones existentes
        await cancelZenNotifications();
        
        // Programar nuevas notificaciones con el estado correcto de sonidos
        // Usamos horaInicio del temporizador para sincronización precisa
        await scheduleZenNotifications(tiempoTotal.value, newState, horaInicio.value);
      }
      
      // Mostrar feedback al usuario
      $q.notify({
        message: newState ? t('sounds.enabled') : t('sounds.disabled'),
        color: newState ? 'positive' : 'warning',
        icon: newState ? 'volume_up' : 'volume_off',
        timeout: 2000
      });
    };

    /**
     * Texto del botón de sonidos
     */
    const soundsButtonText = computed(() => {
      return timerSoundsEnabled.value 
        ? t('sounds.disable') 
        : t('sounds.enable');
    });

    /**
     * Icono del botón de sonidos
     */
    const soundsIcon = computed(() => {
      return timerSoundsEnabled.value 
        ? 'volume_up' 
        : 'volume_off';
    });

    /**
     * Cambia el idioma global, actualiza notificaciones y guarda la preferencia.
     * @param {string} lang - Código del idioma (es, en, zh, hi).
     */
    const cambiarIdioma = async (lang: string) => {
      locale.value = lang;
      ZenStorage.setLocale(lang);
      if (corriendo.value && notificationsEnabled.value) {
        const { scheduleZenNotifications, cancelZenNotifications } = useZenNotifications();
        
        // Cancelar notificaciones existentes
        await cancelZenNotifications();
        
        // Reprogramamos las notificaciones futuras con los nuevos textos traducidos
        // Usamos horaInicio del temporizador para sincronización precisa
        await scheduleZenNotifications(tiempoTotal.value, notificationSoundsEnabled.value, horaInicio.value);
      }
    };

    /** Abre el modal de configuración de tiempo. */
    const mostrarConfiguracion = () => {
      mostrarDialogo.value = true;
    };

    /**
     * Recibe la nueva configuración y reinicia el cronómetro.
     * @param {number} nuevoTiempoMin - El tiempo seleccionado en minutos.
     */
    const aplicarConfiguracion = (nuevoTiempoMin: number) => {
      tiempoTotal.value = nuevoTiempoMin * 60;
      ZenStorage.setTimerDuration(nuevoTiempoMin);
      reiniciarCronometro();
    };

    /**
     * Solicita permisos de notificación y muestra feedback visual y sugerencias de batería.
     */
    const probarPermisos = async () => {
      const granted = await requestZenPermissions();
      if (granted) {
        $q.notify({ message: t('timer.permission_granted'), color: 'positive', icon: 'check_circle' });

        // Consejos de batería: Fundamental para que Android no 'mate' las vibraciones
        $q.notify({
          message: t('timer.battery_tip'),
          color: 'info',
          icon: 'battery_alert',
          timeout: 5000
        });
        
        // Si el temporizador está corriendo y las notificaciones están habilitadas,
        // reprogramar notificaciones para asegurar que tengan permisos
        if (corriendo.value && notificationsEnabled.value) {
          const { scheduleZenNotifications, cancelZenNotifications } = useZenNotifications();
          await cancelZenNotifications();
        await scheduleZenNotifications(tiempoTotal.value, notificationSoundsEnabled.value, horaInicio.value);
        }
      } else {
        $q.notify({ message: t('timer.permission_denied'), color: 'negative', icon: 'error' });
      }
    };

    /** Abre los enlaces de soporte externos. */
    const abrirEnlace = () => {
      window.open("https://buymeacoffee.com/gaitan2266v", "_blank");
    };

    /**
     * Ciclo de Vida: Inicializa la app, crea canales, pide permisos y activa el auto-inicio.
     */
    onMounted(async () => {
      document.title = ZEN_CONFIG.APP_NAME;

      // 1. Restaurar Tema
      const temaGuardado = ZenStorage.getThemeMode();
      if (temaGuardado !== null) {
        aplicarTema(temaGuardado);
      } else {
        // Por defecto: sistema
        aplicarTema('system');
      }

      // 2. Restaurar Idioma
      const idiomaGuardado = ZenStorage.getLocale();
      if (idiomaGuardado) {
        locale.value = idiomaGuardado;
      }

      // 3. Restaurar Duración del Temporizador
      const duracionGuardada = ZenStorage.getTimerDuration();
      if (duracionGuardada !== null) {
        tiempoTotal.value = duracionGuardada * 60;
      }

      // 4. Escuchar cambios en el tema del sistema
      if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleSystemThemeChange = () => {
          if (temaSeleccionado.value === 'system') {
            $q.dark.set(mediaQuery.matches);
          }
        };
        
        mediaQuery.addEventListener('change', handleSystemThemeChange);
        
        // Limpiar listener al desmontar
        onBeforeUnmount(() => {
          mediaQuery.removeEventListener('change', handleSystemThemeChange);
        });
      }

      await createZenChannel();
      await requestZenPermissions();

      // Verificar soporte de notificaciones web
      webNotificationsSupported.value = 'Notification' in window && 'serviceWorker' in navigator;
      if (webNotificationsSupported.value) {
        webNotificationsPermission.value = checkNotificationPermission();
      }

      toggleCronometro();

      // Escuchamos cuando la app vuelve al primer plano para sincronizar el timer
      window.addEventListener('zen:appStateChange', (event: any) => {
        const { isActive } = event.detail
        if (isActive) {
          sincronizarTrasBackground();
        }
      });
    });

    /** Ciclo de Vida: Limpieza de seguridad al destruir la vista. */
    onBeforeUnmount(() => {
      detenerCronometro();
      window.removeEventListener('zen:appStateChange', sincronizarTrasBackground as any);
    });

    return {
      tiempoFormateado,
      corriendo,
      esFaseRespiracion,
      tiempoTotal,
      mostrarDialogo,
      toggleCronometro,
      reiniciarCronometro,
      mostrarConfiguracion,
      aplicarConfiguracion,
      probarPermisos,
      toggleTema,
      temaIcon,
      toggleNotifications,
      notificationsEnabled,
      notificationsButtonText,
      notificationsIcon,
       toggleSounds,
       soundsEnabled: timerSoundsEnabled,
      soundsButtonText,
      soundsIcon,
       cambiarIdioma,
       abrirEnlace
    };
  },
});
</script>

<style scoped>
/* Contenedor principal que centra vertical y horizontalmente */
.timer-container {
  width: 100%;
  max-width: 600px;
  height: calc(100vh - 50px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: radial-gradient(circle at center, rgba(0, 230, 118, 0.03) 0%, transparent 70%);
}

.timer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
}

/* Ajustes globales de estética premium */
body.body--dark .timer-container {
  background: radial-gradient(circle at center, rgba(0, 230, 118, 0.05) 0%, rgba(18, 18, 18, 1) 100%);
}

.q-header {
  background: transparent !important;
  color: inherit;
}

body.body--dark .q-header {
  background: rgba(18, 18, 18, 0.8) !important;
  backdrop-filter: blur(10px);
}
</style>
