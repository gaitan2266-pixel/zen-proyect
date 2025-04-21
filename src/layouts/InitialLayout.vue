<template>
  <q-layout view="hHh lpR fFf">
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
import { useRoute, useRouter } from "vue-router";
import { FirebaseStore } from "src/stores/FirebaseStore";
import { defineComponent, onBeforeMount } from "vue";

import { ProtectionRoutesStore } from "src/stores/ProtectionRoutesStore";

export default defineComponent({
  name: "InitialLayout",
  mounted() {
  },
  created() {},
  setup(props) {
    onBeforeMount(() => {
      store.IniciarFirebase();
      rutas.ProtejerRutas();
    });

    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    const rutas = ProtectionRoutesStore();

    return { route, router, store };
  },
});
</script>
