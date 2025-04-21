<template>
  <!-- ctrl+chif+p abrir la consola -->
  <q-layout view="hHh lpR fFf">
    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-expansion-item
          dense
          dense-toggle
          expand-separator
          default-opened
          popup
          icon="perm_identity"
          label="Account settings"
        >
          <q-card>
            <q-card-section>
              <q-item
                @click="CerrarSesion()"
                clickable
                active-class="my-menu-link"
                v-ripple
              >
                <q-item-section avatar>
                  <q-avatar>
                    <q-icon color="blue-10" name="web" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>Cerrar sesion</q-item-label>
                </q-item-section>
              </q-item>
              <q-separator />
              <q-separator />

              <q-item clickable active-class="my-menu-link" v-ripple>
                <q-item-section avatar>
                  <q-avatar>
                    <q-icon name="web" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>My page</q-item-label>
                </q-item-section>
              </q-item>
              <q-separator />
              <q-separator />

              <q-item clickable active-class="my-menu-link" v-ripple>
                <q-item-section avatar>
                  <q-avatar>
                    <q-icon name="web" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>My page</q-item-label>
                </q-item-section>
              </q-item>
              <q-separator />
              <q-separator />
            </q-card-section>
          </q-card>
        </q-expansion-item>

        <q-expansion-item
          dense
          popup
          expand-separator
          icon="perm_identity"
          label="Account settings"
        >
          <q-card>
            <q-card-section>
              <q-item clickable active-class="my-menu-link" v-ripple>
                <q-item-section avatar>
                  <q-avatar>
                    <q-icon name="web" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>My page</q-item-label>
                </q-item-section>
              </q-item>
              <q-separator />
              <q-separator />

              <q-item clickable active-class="my-menu-link" v-ripple>
                <q-item-section avatar>
                  <q-avatar>
                    <q-icon name="web" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>My page</q-item-label>
                </q-item-section>
              </q-item>
              <q-separator />
              <q-separator />

              <q-item clickable active-class="my-menu-link" v-ripple>
                <q-item-section avatar>
                  <q-avatar>
                    <q-icon name="web" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>My page</q-item-label>
                </q-item-section>
              </q-item>
              <q-separator />
              <q-separator />

              <q-item clickable active-class="my-menu-link" v-ripple>
                <q-item-section avatar>
                  <q-avatar>
                    <q-icon name="web" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>My page</q-item-label>
                </q-item-section>
              </q-item>
              <q-separator />
              <q-separator />
            </q-card-section>
          </q-card>
        </q-expansion-item>
      </q-list>
      <q-space></q-space>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
import { useRoute, useRouter } from "vue-router";

import { FirebaseStore } from "src/stores/FirebaseStore";

import { defineComponent, ref, reactive, onBeforeMount, onMounted } from "vue";

export default defineComponent({
  name: "AdminLayout",
  mounted() {
    //this.store.ProtejerRutas();
  },
  created() {},
  setup() {
    onBeforeMount(() => {
      store.IniciarFirebase();
      //protejerRutasMiddleware.ProtejerRutas();
    });

    const contador = ref(1);

    const link = ref("inbox");

    const BotonResponsive = ref(false);
    const BotonResponsive2 = ref(false);
    const leftDrawerOpen = ref(false);
    const drawer = ref(false);

    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();

    function IrHome() {
      if(route.path !== "/"){
        router.replace({ path: "/" });
      }
    }

    function CerrarSesion(){
      //let autenticacion = dataUsuarioStore.ObtenerAutenticacion();
      store.CerrarSesion();
    }

    return {
      contador,
      link,
      BotonResponsive,
      BotonResponsive2,
      leftDrawerOpen,
      drawer,
      route,
      router,
      store,
      IrHome,
      CerrarSesion,
    };
  },
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
}

header {
  width: 100%;
}

header nav {
  width: 100%;
  max-width: 1000px;
  margin: 20px auto;
  background: #024959;
}

.menu_bar {
  display: none;
}

header nav ul {
  overflow: hidden;
  list-style: none;
}

header nav ul li {
  float: left;
}

header nav ul li a {
  color: rgb(255, 255, 255);
  padding: 20px;
  display: block;
  text-decoration: none;
}

header nav ul li span {
  margin-right: 10px;
}

header nav ul li a:hover {
  background: #037e8c;
}

section {
  padding: 20px;
}

.logo {
  display: block;
}

.buscar {
  display: block;
}

.buscar-2 {
  display: none;
}

.opciones {
  display: block;
}

@media screen and (max-width: 1025px) {
  .logo {
    display: none;
  }

  .buscar {
    display: none;
  }

  .buscar-2 {
    display: block;
  }

  .opciones {
    display: none;
  }

  header nav {
    width: 80%;
    height: 100%;
    left: -100%;
    margin: 0;
    position: fixed;
  }

  header nav ul li {
    display: block;
    float: none;
    border-bottom: 1px solid rgba(2, 63, 153, 0.3);
  }

  .menu_bar {
    display: block;
    width: 100%;
    background: #ccc;
  }

  .menu_bar .bt-menu {
    display: block;
    padding: 20px;
    background: #095263;
    color: #fff;
    text-decoration: none;
    font-weight: bold;
    font-size: 25px;
    -webkit-box-sizing: border-box;
    -moz-box-sizing: border-box;
    box-sizing: border-box;
  }

  .menu_bar span {
    float: right;
    font-size: 40px;
  }

  .my-menu-link {
    border-left: 4px solid #2698d6;
  }

  btn-block {
    display: block;
    width: 100%;
    border: none;
    background-color: rgb(19, 0, 105);
    color: white;
    padding: 14px 28px;
    font-size: 36px;
    cursor: pointer;
    text-align: center;
    font-weight: bold;
  }
}
</style>
