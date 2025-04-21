<template></template>

<script>
import { defineComponent } from "@vue/composition-api";

export default {
  name: "ComponenteUsuario",
  props: {
    //Type control style
    crear: {
      type: Boolean,
    },
    usuario: {
      type: Object,
    },
    usuarioSeleccionado: {
      type: Object,
    },
  },
  data() {
    return {};
  },
  created() {},
  mounted() {},
  methods: {},
};
</script>

<style scoped></style>
