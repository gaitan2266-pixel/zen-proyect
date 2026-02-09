<template>
  <div class="row justify-center q-col-gutter-sm q-col-gutter-md-md q-col-gutter-lg-lg q-mt-lg q-px-md">
    <!-- Botón Play/Pausa: Controla la ejecución del temporizador -->
    <div class="col-12 col-xs-4 col-sm-3 col-md-2 flex justify-center">
      <q-btn
        @click="$emit('toggle')"
        color="primary"
        round
        class="control-btn"
        :size="btnSize"
      >
        <q-icon :name="corriendo ? 'pause' : 'play_arrow'" size="md" />
      </q-btn>
    </div>

    <!-- Botón Reiniciar: Vuelve el tiempo al valor configurado -->
    <div class="col-12 col-xs-4 col-sm-3 col-md-2 flex justify-center">
      <q-btn
        @click="$emit('reset')"
        round
        color="primary"
        class="control-btn"
        :size="btnSize"
      >
        <q-icon name="replay" size="md" />
      </q-btn>
    </div>

    <!-- Botón Configuración: Abre el modal de ajuste de intervalos -->
    <div class="col-12 col-xs-4 col-sm-3 col-md-2 flex justify-center">
      <q-btn
        @click="$emit('settings')"
        color="primary"
        round
        class="control-btn"
        :size="btnSize"
      >
        <q-icon name="settings" size="md" />
      </q-btn>
    </div>
  </div>
</template>

<script lang="ts">
/**
 * Componente TimerControls
 *
 * Centraliza la botonera de control de la aplicación.
 * Utiliza eventos (emits) para comunicar las acciones del usuario al orquestador principal.
 */
import { defineComponent, computed } from 'vue';
import { useQuasar } from 'quasar';

export default defineComponent({
  name: 'TimerControls',
  props: {
    /** Determina qué icono mostrar (Play o Pausa). */
    corriendo: { type: Boolean, required: true }
  },
  emits: ['toggle', 'reset', 'settings'],
  setup() {
    const $q = useQuasar();

    /**
     * Calcula dinámicamente el tamaño de los botones según el ancho de pantalla.
     * Mejora la ergonomía en dispositivos móviles táctiles.
     */
    const btnSize = computed(() => {
      if ($q.screen.width < 400) return 'md';
      if ($q.screen.lt.sm) return 'lg';
      return 'xl';
    });

    return { btnSize };
  }
});
</script>

<style scoped>
/* Gradiente Zen: Identidad visual de los botones de acción principal */
.control-btn {
  background: linear-gradient(135deg, #00E676, #00BFA5);
  color: white;
  width: min(80px, 20vw);
  height: min(80px, 20vw);
  box-shadow: 0 4px 15px rgba(0, 230, 118, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.control-btn:active {
  transform: scale(0.92);
  box-shadow: 0 2px 8px rgba(0, 230, 118, 0.2);
}

@media (max-width: 599px) {
  .control-btn { width: min(60px, 15vw); height: min(60px, 15vw); }
}
</style>
