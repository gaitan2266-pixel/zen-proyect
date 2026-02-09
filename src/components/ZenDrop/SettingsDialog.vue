<template>
  <q-dialog v-model="internalModel">
    <q-card style="min-width: 300px; max-width: 500px">
      <!-- Título del Diálogo (Traducido) -->
      <q-card-section>
        <div class="text-h6">{{ $t('actions.configure') }}</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <div class="text-subtitle2 q-mb-md">{{ $t('actions.select_duration') }}</div>

        <!-- Grid de Opciones de Tiempo -->
        <div class="row q-col-gutter-sm q-mb-lg">
          <div
            class="col-6"
            v-for="opcion in opcionesTiempo"
            :key="opcion.valor"
          >
            <q-btn
              :label="opcion.label"
              :color="nuevoTiempo === opcion.valor ? 'primary' : 'grey-7'"
              :outline="nuevoTiempo !== opcion.valor"
              @click="seleccionarPredefinido(opcion.valor)"
              class="full-width"
              padding="md"
              size="md"
              no-caps
            />
          </div>
        </div>

        <!-- Entrada de Tiempo Personalizada -->
        <div class="custom-time-input">
          <q-input
            v-model.number="customMinutes"
            type="number"
            :label="$t('actions.custom_minutes')"
            outlined
            dense
            @update:model-value="onCustomInput"
             :rules="[val => val > 0 || 'You must enter a number greater than 0']"
            mask="###"
          >
            <template v-slot:append>
              <q-icon name="timer" />
            </template>
          </q-input>
        </div>

        <!-- Sección de Diagnóstico -->
        <div class="test-notification-section q-mt-md text-center">
           <q-btn
             color="secondary"
             icon="notifications_active"
             :label="$t('actions.test')"
             @click="$emit('test-permissions')"
             outline
             no-caps
             size="sm"
           />
        </div>
      </q-card-section>

      <!-- Acciones Finales -->
      <q-card-actions align="right" class="q-px-md q-pb-md">
        <q-btn
          flat
          :label="$t('actions.cancel')"
          color="negative"
          @click="internalModel = false"
          padding="sm md"
        />
        <q-btn
          unelevated
          :label="$t('actions.apply')"
          color="primary"
          @click="aplicar"
          padding="sm md"
          :disable="!esValido"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts">
import { defineComponent, ref, watch, computed, onMounted } from 'vue';

export default defineComponent({
  name: 'SettingsDialog',
  props: {
    modelValue: { type: Boolean, required: true },
    tiempoActualMin: { type: Number, required: true }
  },
  emits: ['update:modelValue', 'apply', 'test-permissions'],
  setup(props, { emit }) {
    const nuevoTiempo = ref(props.tiempoActualMin);
    const customMinutes = ref<number | null>(null);

    // Si el tiempo actual no está en los predefinidos, lo cargamos en custom
    onMounted(() => {
      const predefinido = [1, 2, 5, 10].find(v => v === props.tiempoActualMin);
      if (!predefinido) {
        customMinutes.value = props.tiempoActualMin;
      }
      // Asegurar que nuevoTiempo tenga el valor correcto
      nuevoTiempo.value = props.tiempoActualMin;
    });

    /**
     * Opciones de intervalo predefinidas.
     */
    const opcionesTiempo = [
      { valor: 1, label: '1 min' },
      { valor: 2, label: '2 min' },
      { valor: 5, label: '5 min' },
      { valor: 10, label: '10 min' },
    ];

    const seleccionarPredefinido = (valor: number) => {
      nuevoTiempo.value = valor;
      customMinutes.value = null; // Limpiar manual al usar botón
    };

    const onCustomInput = (val: any) => {
      if (val) {
        // Limpiar puntos, comas y signos (mecanismo extra de seguridad)
        const limpio = String(val).replace(/[^0-9]/g, '');
        const num = parseInt(limpio, 10);
        if (!isNaN(num) && num > 0) {
          customMinutes.value = num;
          nuevoTiempo.value = num;
        }
      }
    };

    const aplicar = () => {
      if (esValido.value) {
        emit('apply', nuevoTiempo.value);
        internalModel.value = false;
      }
    };

    const esValido = computed(() => {
      return nuevoTiempo.value > 0;
    });

    const internalModel = ref(props.modelValue);
    watch(() => props.modelValue, (val) => {
      internalModel.value = val;
    });
    watch(internalModel, (val) => {
      emit('update:modelValue', val);
    });

    return {
      nuevoTiempo,
      opcionesTiempo,
      aplicar,
      internalModel,
      customMinutes,
      onCustomInput,
      seleccionarPredefinido,
      esValido
    };
  }
});
</script>
