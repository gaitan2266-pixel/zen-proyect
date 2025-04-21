<template>
  <q-layout view="hHh lpR fFf">

    <q-header reveal bordered elevated class="text-white">
      <div class="flex-container">
        <q-btn @click="IrHome()" flat no-caps class="q-ml-xs" v-if="$q.screen.width >= 1027">
          <q-icon color="red" size="28px" />
          <q-toolbar-title class="text-white text-bold">
            <q-avatar logo>
              <img src="https://advancedbytez.com/wp-content/uploads/2022/03/Accessibility-for-your-Online-eCommerce-Store.jpg" />
            </q-avatar>
            Shop Latam
          </q-toolbar-title>
        </q-btn>

        <q-input v-if="$q.screen.width >= 630" label="Busca tu producto" type="search" clearable rounded outlined
          v-model="buscar">
          <template v-slot:append>
            <q-btn class="glossy" round color="blue-10" text-color="white" icon="search" unelevated />
            <q-btn class="glossy" round color="blue-10" text-color="white" icon="mic" unelevated />
          </template>
        </q-input>

        <q-btn-group rounded v-if="$q.screen.width >= 400">
          <q-btn round>
            <q-avatar size="lg">
              <img src="src\images\imagenlinkedin.jpg">
            </q-avatar>
          </q-btn>

          <q-btn no-caps icon="local_mall" class="glossy q-pa-md" dark round color="blue-10">
            <q-tooltip>Mis Compras</q-tooltip></q-btn>

          <q-btn no-caps class="glossy" dark round color="blue-10" icon="favorite">
            <q-tooltip>Favoritos</q-tooltip>
          </q-btn>

          <q-btn no-caps class="glossy" round color="blue-10" icon="notifications">
            <q-tooltip>Notificaciones</q-tooltip>
          </q-btn>

          <q-btn no-caps class="glossy" round color="blue-10" icon="shopping_cart" @click="IrCarrito()">
            <q-tooltip>Ir al carrito</q-tooltip>
          </q-btn>
          <q-btn no-caps class="glossy" round color="blue-10" icon="exit_to_app" @click="CerrarSesion()">
            <q-tooltip>Cerrar sesion</q-tooltip>
          </q-btn>
        </q-btn-group>



        <div class="q-pa-md">
          <q-btn-dropdown :align="'left'" class="q-pa-md" label="Menu" v-if="$q.screen.width <= 400"
            v-model="BotonResponsive" icon="list" rounded color="blue-7">
            <q-list bordered padding class="q-pa-md rounded-borders text-primary">
              <q-item class="bg-blue-10 text-white" clickable v-ripple>
                <q-item-section avatar>
                  <q-icon name="account_circle" />
                </q-item-section>
                <q-item-section>Mi Perfil</q-item-section>
              </q-item>

              <q-item class="q-pa-md bg-blue-10 text-white" clickable v-ripple>
                <q-item-section avatar>
                  <q-icon name="local_mall" />
                </q-item-section>
                <q-item-section>Mis Compras</q-item-section>
              </q-item>
              <q-item class="q-pa-md bg-blue-10 text-white" clickable v-ripple>
                <q-item-section avatar>
                  <q-icon name="favorite" />
                </q-item-section>
                <q-item-section>Favoritos</q-item-section>
              </q-item>
              <q-item class="q-pa-md bg-blue-10 text-white" clickable v-ripple>
                <q-item-section avatar>
                  <q-icon name="notifications" />
                </q-item-section>
                <q-item-section>Notificaciones</q-item-section>
              </q-item>
              <q-item class="q-pa-md bg-blue-10 text-white" clickable v-ripple>
                <q-item-section avatar>
                  <q-icon name="shopping_cart" />
                </q-item-section>
                <q-item-section>Carrito de Compras</q-item-section>
              </q-item>
              <q-item class="q-pa-md bg-blue-10 text-white" clickable v-ripple>
                <q-item-section avatar>
                  <q-icon name="exit_to_app" />
                </q-item-section>
                <q-item-section>Cerrar Sesion</q-item-section>
              </q-item>

            </q-list>
          </q-btn-dropdown>
        </div>
      </div>
    </q-header>

    <!-- <div class="row">
      <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"></div>

      <div class="col-xl-10 col-lg-10 col-md-10 col-sm-12 col-xs-12">
        <div class="row">
          <div class="col-xl-4 col-lg-4 col-md-4 col-sm-6 col-xs-12">
            <q-btn @click="IrHome()" flat no-caps class="q-ml-xs logo">
              <q-icon color="red" size="28px" />
              <q-toolbar-title class="text-white text-bold">
                <q-avatar logo>
                  <img src="https://http2.mlstatic.com/static/org-img/homesnw/mercado-libre.png?v=2" />
                </q-avatar>
                Mercado Libre
              </q-toolbar-title>
            </q-btn>
          </div>

          <div class="col-xl-4 col-lg-4 col-md-4 col-sm-6 col-xs-12">
            <q-input label="Busca tu producto" type="search" clearable rounded outlined v-model="buscar">
              <template v-slot:append>
                <q-btn class="buscar glossy" round color="blue-10" text-color="white" icon="search" unelevated />
                <q-btn class="buscar glossy" round color="blue-10" text-color="white" icon="mic" unelevated />
              </template>
            </q-input>
          </div>

          <div class="col-xl-4 col-lg-4 col-md-4 col-sm-6 col-xs-12">
            <q-btn-group rounded>
              <q-btn round>
                <q-avatar size="lg">
                  <img
                    src="https://scontent.fnva1-1.fna.fbcdn.net/v/t1.18169-9/29571408_1518874541515424_2125185690490147888_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=09cbfe&_nc_eui2=AeFYAbOl8HF1vct1o5AJ9TcPnZcpeFXvXUWdlyl4Ve9dRZpjNBJRohoA96thTRU-nASlRwrrqJPAXW-bXUwLcDYf&_nc_ohc=5otwvRLSfQAAX-f3jEU&_nc_ht=scontent.fnva1-1.fna&oh=00_AfDCzn2_vF2xAbINJ-eZY1pCQVGSpsP7iK_niHMDCZv4BA&oe=63BCD4AD">
                </q-avatar>
              </q-btn>

              <q-btn no-caps icon="local_mall" class="glossy q-pa-md" dark round color="blue-10">
                <q-tooltip>Mis Compras</q-tooltip></q-btn>

              <q-btn no-caps class="glossy" dark round color="blue-10" icon="favorite">
                <q-tooltip>Favoritos</q-tooltip>
              </q-btn>

              <q-btn no-caps class="glossy" round color="blue-10" icon="notifications">
                <q-tooltip>Notificaciones</q-tooltip>
              </q-btn>

              <q-btn no-caps class="glossy" round color="blue-10" icon="shopping_cart" @click="IrCarrito()">
                <q-tooltip>Ir al carrito</q-tooltip>
              </q-btn>
              <q-btn no-caps class="glossy" round color="blue-10" icon="exit_to_app" @click="store.CerrarSesion()">
                <q-tooltip>Cerrar sesion</q-tooltip>
              </q-btn>
            </q-btn-group>
          </div>
        </div>
      </div>

      <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"></div>
    </div> -->

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
import { FirebaseStore } from "src/stores/FirebaseStore";
import { defineComponent, ref, onBeforeMount, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";

/* import { Auth, getAuth, getIdToken, onAuthStateChanged } from "firebase/auth";*/


import { ProtectionRoutesStore } from "src/stores/ProtectionRoutesStore";

//import ProtectLoginRouteMiddleware from "src/clases/ProtectLoginRouteMiddleware";

export default defineComponent({
  name: "MainLayout",
  mounted() {
    this.store.IniciarFirebase();
    //this.store.ProtejerRutas();
  },
  setup(props) {
    onBeforeMount(() => {
      store.IniciarFirebase(); //Iniciar Firebase
      rutas.ProtejerRutas();
    });

    //Numeros
    const contador = ref(1);

    //String
    const buscar = ref("");

    //Booleanos
    const BotonResponsive = ref(false);
    const BotonResponsive2 = ref(false);
    const leftDrawerOpen = true;
    const drawer = false;
    const miniState = true;

    //Arreglos
    //Objetos
    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    //const dataUsuarioStore = DataUsuarioStore();
    const rutas = ProtectionRoutesStore();


    //Definicion de metodos
    function BorrarCookies() {
      var cookies = document.cookie.split(";");

      for (var i = 0; i < cookies.length; i++) {
        var cookie = cookies[i];
        var eqPos = cookie.indexOf("=");
        var name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT";
      }
    }

    function IrPublicaciones() {
      if (route.path !== "/Publicaciones") {
        router.replace({ path: "/Publicaciones" });
      }
    }

    function CerrarSesion() {
      //let autenticacion = dataUsuarioStore.ObtenerAutenticacion();
      store.CerrarSesion();
    }

    function AbrirCompras() {
      if (route.path !== "/compras") {
        router.replace({ path: "/compras" });
      }
    }

    function IrCarrito() {
      if (route.path !== "/carrito") {
        router.push({ path: "/carrito" });
      }
    }

    function IrHome() {
      if (route.path !== "/") {
        router.replace({ path: "/" });
      }
    }

    return {
      contador,
      BotonResponsive,
      BotonResponsive2,
      leftDrawerOpen,
      buscar,
      drawer,
      miniState,
      route,
      router,
      store,
      BorrarCookies,
      IrPublicaciones,
      CerrarSesion,
      AbrirCompras,
      IrCarrito,
      IrHome,
    };
  },
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.flex-container {
  display: flex;
  flex-flow: row nowrap;
  align-items: center;
  justify-content: space-between;
  padding: 5px 5%;
  /* width: 83%; */
}

button {
  margin: 0.1% 0.4%;
  padding: 0;
}

header nav ul li a {
  padding: 20px;
  display: block;
  text-decoration: none;
}

header nav {
  width: 100%;
  max-width: 1000px;
  margin: 20px auto;
  background: #379fb7;
}

header nav ul li a:hover {
  background: #037e8c;
}

header nav ul {
  overflow: hidden;
  list-style: none;
}

header {
  width: 100%;
}


header nav ul li {
  float: left;
}

header nav ul li span {
  margin-right: 10px;
}

section {
  padding: 20px;
}


@media screen and (max-width: 1025px) {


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
    border-bottom: 1px solid rgba(0, 0, 0, 0.3);
  }

}
</style>
