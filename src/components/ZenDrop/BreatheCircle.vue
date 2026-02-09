<template>
  <div class="timer-circle-container">
    <div class="timer-circle">
      <!-- Círculo de Fondo con Profundidad (Glassmorphism sutil) -->
      <div class="timer-outer-glow"></div>
      <div class="timer-bg-inner"></div>

      <!-- Círculo de Pulsión (Dual: Respiración Suave o Profunda) -->
      <div :class="['breathe-ring', {
        'breathing-active': esFaseRespiracion,
        'breathing-steady': corriendo && !esFaseRespiracion
      }]"></div>

      <!-- Anillo de Progreso Estilo Neón -->
      <div class="neon-progress-ring"></div>

      <!-- Marcas de Graduación Premium -->
      <div class="premium-ticks"></div>

      <!-- Tiempo Central con Tipografía Moderna -->
      <p class="timer-display" :class="{ 'text-breathing': esFaseRespiracion }">
        {{ esFaseRespiracion ? $t('timer.breathe_title') : displayTime }}
      </p>
    </div>
  </div>
</template>

<script lang="ts">
/**
 * Componente BreatheCircle - Edición Premium (Estilo Freepik Green)
 *
 * Ahora integra la fase de respiración activa de 6 segundos.
 */
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'BreatheCircle',
  props: {
    /** Tiempo formateado para el countdown */
    displayTime: { type: String, required: true },
    /** Indica si el cronómetro global está corriendo */
    corriendo: { type: Boolean, required: true },
    /** Indica si estamos en los 6 segundos de inhalación/exhalación */
    esFaseRespiracion: { type: Boolean, default: false }
  }
});
</script>

<style scoped>
.timer-circle-container {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: min(320px, 95vw);
  height: min(320px, 95vw);
  margin: 2rem 0;
}

.timer-circle {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Efecto de resplandor exterior */
.timer-outer-glow {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 230, 118, 0.1) 0%, transparent 70%);
  z-index: 0;
}

/* Fondo interno del reloj */
.timer-bg-inner {
  position: absolute;
  width: 92%;
  height: 92%;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.05);
  z-index: 1;
}

/* El anillo que anima la respiración (Modificado para 6 segundos) */
.breathe-ring {
  position: absolute;
  width: 80%;
  height: 80%;
  border-radius: 50%;
  border: 6px solid rgba(0, 230, 118, 0.4);
  z-index: 2;
  opacity: 0;
  transform: scale(0.8);
}

/* Anillo de progreso principal (Estética Verde Neón) */
.neon-progress-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 12px solid #00E676;
  border-top-color: #1DE9B6;
  filter: drop-shadow(0 0 8px rgba(0, 230, 118, 0.5));
  z-index: 4;
}

/* Marcas decorativas premium */
.premium-ticks {
  position: absolute;
  width: 96%;
  height: 96%;
  border-radius: 50%;
  background-image: radial-gradient(circle at center, transparent 68%, #e0e0e0 68.5%, #e0e0e0 70%, transparent 70.5%);
  background-size: 15px 15px;
  opacity: 0.6;
  z-index: 3;
}

/* Tipografía del tiempo */
.timer-display {
  font-size: min(calc(12vw), 72px);
  font-weight: 800;
  font-family: 'Inter', sans-serif;
  color: #1a1a1a;
  letter-spacing: -2px;
  z-index: 5;
  margin: 0;
  transition: all 0.3s ease;
}

/* Estilo especial cuando sale el texto "Breathe" */
.text-breathing {
  font-size: min(calc(10vw), 48px) !important;
  color: #00BFA5 !important;
  text-transform: uppercase;
}

/* ANIMACIÓN DE RESPIRACIÓN DE 6 SEGUNDOS (3s Inhala, 3s Exhala) */
.breathing-active {
  opacity: 1;
  animation: breathe-6s 6s ease-in-out forwards;
}

@keyframes breathe-6s {
  0% { transform: scale(0.85); opacity: 0.3; }
  50% {
    transform: scale(1.25);
    opacity: 1;
    border-width: 15px;
    box-shadow: 0 0 40px rgba(0, 230, 118, 0.4);
  }
  100% { transform: scale(0.85); opacity: 0.3; }
}

/* ANIMACIÓN DE RESPIRACIÓN CONSTANTE (Estado Normal - 4s) */
.breathing-steady {
  opacity: 1; /* Asegurar visibilidad */
  animation: breathe-steady 4s ease-in-out infinite;
}

@keyframes breathe-steady {
  0%, 100% {
    transform: scale(0.95);
    opacity: 0.4;
    border-color: rgba(0, 230, 118, 0.2);
  }
  50% {
    transform: scale(1.05); /* Expansión sutil */
    opacity: 0.7;
    border-color: rgba(0, 230, 118, 0.5);
    box-shadow: 0 0 15px rgba(0, 230, 118, 0.1);
  }
}

/* Soporte para Modo Oscuro Profesional */
body.body--dark .timer-bg-inner {
  background: #121212;
  box-shadow: inset 0 2px 15px rgba(0, 0, 0, 0.5);
}

body.body--dark .timer-display {
  color: #ffffff;
}

body.body--dark .premium-ticks {
  background-image: radial-gradient(circle at center, transparent 68%, #333 68.5%, #333 70%, transparent 70.5%);
}

@media (max-width: 599px) {
  .timer-circle-container { width: min(280px, 90vw); height: min(280px, 90vw); }
  .timer-display { font-size: min(calc(12vw), 50px); }
  .neon-progress-ring { border-width: 8px; }
}
</style>
