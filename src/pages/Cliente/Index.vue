<template>
  <!-- class="full-width column wrap justify-end items-start content-start" -->
  <!-- class="q-pa-md q-gutter-sm" -->
  <div>
    <!-- fit column inline -->
    <!-- fontawesomeicons pack de iconos -->
    <link rel="stylesheet" href="https://pro.fontawesome.com/releases/v5.10.0/css/all.css"
      integrity="sha384-AYmEC3Yw5cVb3ZcuHtOA93w35dYTsvhLPVnYs9eStHfGJvOvKxVfELGroGkvsg+p" crossorigin="anonymous" />
    <div>
      <div class="row bg-positive">
        <div class="col-xl-1 col-lg-1 col-md-1 col-sm-1 col-xs-0"> </div>
        <div class="col-xl-11 col-lg-11 col-md-11 col-sm-11 col-xs-7 q-pa-sm">
          <q-tabs v-if="$q.screen.width >= 1027" class="pestañas q-pa-md" active-color="white" indicator-color="blue-7"
            v-model="tab" align="left" narrow-indicator>
            <!-- <q-route-tab to="/Categorias" exact label="CATEGORIA" /> -->
            <q-route-tab to="/Ofertas" exact label="OFERTAS" />
            <!-- <q-route-tab to="/Historial" exact label="HISTORIAL" /> -->
            <q-route-tab to="/Supermercado" exact label="SUPERMERCADO" />
            <q-route-tab to="/Moda" exact label="MODA" />
            <!-- <q-route-tab to="/Ayuda" exact label="AYUDA / PQR" /> -->
          </q-tabs>
        </div>
        <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"> </div>
        <q-space></q-space>
      </div>

      <q-card bordered>
        <q-card-section>
          <div class="row">
            <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"></div>
            <div class="col-xl-11 col-lg-11 col-md-11 col-sm-12 col-xs-12">
              <div class="row items-start q-pa-md">
                <q-card bordered v-for="(task, index) in tasks" :key="index"
                  class="col-xl-3 col-lg-3 col-md-3 col-sm-6 col-xs-12 grid-item1 q-pa-md">
                  <div>
                    <!-- class="my-content" -->
                    <div @click="VerDetalles(index)">
                      <!-- class="pointerproduct" -->
                      <!-- @click="VerDetalles(index)" -->

                      <!-- <div width="100px" height="100px">
                    <div>
                      <q-img width="100%" height="250px" :src="AgregarImagenLista(index)" />
                    </div>
                    <q-separator />
                  </div> -->

                      <div>
                        <q-img :ratio="1" fit="contain" :src="AgregarImagenLista(index)" />
                      </div>
                      <q-separator />

                      <q-card-section>
                        <div class="justify-around">
                          <div style="color: black" class="text-h6">
                            {{ RetornarPrecioFormateado(task.precio) }}
                          </div>
                          <div style="color: black" class="text-h6">{{ task.titulo }}</div>
                        </div>
                      </q-card-section>
                    </div>

                    <q-separator />

                    <q-card-actions>
                      <div class="row">
                        <div class="col-auto">
                          <q-btn @click="AgregarCarrito(index)" class="glossy" dark rounded color="blue-7"
                            label="Agregar al Carrito" no-caps />
                        </div>
                      </div>
                    </q-card-actions>
                  </div>
                </q-card>
              </div>
            </div>
            <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"></div>
          </div>

        </q-card-section>
      </q-card>
      <!-- </div> -->
    </div>
  </div>
</template>

<script lang="ts">

import { useRoute, useRouter } from "vue-router";

import ProductoClase from "src/clases/Producto";

import { onAuthStateChanged } from "firebase/auth";

import { FirebaseStore } from "stores/FirebaseStore";

import { matMenu } from "@quasar/extras/material-icons";

import ProductoInterface from "src/interfaces/Producto";

import { defineComponent, ref, reactive, onMounted, onBeforeMount } from "vue";
import ServicioProducto from "src/servicios/ServicioProducto";
import { ApiStore } from "src/stores/ApiStore";
//import { DataUsuarioStore } from "src/stores/DataUsuarioStore";

import { GoogleLoginProviderStore } from "src/stores/GoogleLoginProviderStore";
import { FacebookLoginProviderStore } from "src/stores/FacebookLoginProviderStore";
import { CorreoLoginProviderStore } from "src/stores/CorreoLoginProviderStore";

//Obtener acceso a todas las rutas
//Añadir una ruta router.addRoute({path: /about, name: 'about', component: {} });
//Remover router.removeRoute('About');
//Obtener la ruta router.hasRoute('About');
//Obtener todas las rutas router.Routes();

export default defineComponent({
  name: "Index",
  setup(props) {
    onMounted(() => { });

    onBeforeMount(() => {
      IniciarData();
    });

    //Definicion de variables reactivas primitivas
    const matMenu = ref(null);

    //Numeros
    const j = ref(0);
    const pagina = ref(0);
    const tamano = ref(14);
    const cantidad = ref(1);
    const total_compra = ref(0);
    const id_producto = ref(-1);
    const indice_editar = ref(0);

    //String
    const tab = ref("");
    const color = ref("");
    const titulo = ref("");
    const ultimo = ref("");
    const url_image = ref("");
    const buscar = ref("cats");
    /*const nombre = ref("stiwar");
    const pais = ref("Colombia");
    const municipio = ref("Florencia");
    const direccion = ref("Calle 10a");
    const telefono = ref("3508426005");
    const departamento = ref("Caqueta");
    const tarjeta = ref("1651610321321"); */

    //Booleanos
    const card = ref(false);
    const dense = ref(false);
    const lista = ref(false);
    const editar = ref(false);
    const bluetooth = ref(true);
    const denseOpts = ref(false);
    const mobileData = ref(false);

    //Definicion de variables reactivas no primitivas
    //Arreglos
    const fotos = reactive([]);
    const comprados = reactive([]);
    const opciones = reactive(["1", "2", "3", "4"]);
    const options = reactive(["Amarillo", "Azul", "Verde", "Rojo"]);

    //const tasks: Array<ProductoClase> = reactive([]);
    const servicioProducto = new ServicioProducto();
    const tasks = servicioProducto.ObtenerProductos();

    //Objetos
    const store = FirebaseStore();
    const router = useRouter();
    const route = useRoute();
    const apiStore = ApiStore();

    const storeFacebook = FacebookLoginProviderStore();
    const storeGoogle = GoogleLoginProviderStore();
    const storeCorreo = CorreoLoginProviderStore();

    const editedItem = reactive({
      titulo: "",
      id: 0,
      imagen: "",
      precio: 0,
    });

    //Definicion de Metodos
    function VerDetalles(index: number) {
      id_producto.value = index;
      editedItem.id = index;
      editedItem.imagen = editedItem.titulo = tasks.value[index].titulo;
      editedItem.precio = tasks.value[index].precio;
      url_image.value = tasks.value[index].imagen;
      buscar.value = tasks.value[index].titulo;

      let direccionPagina: string = "detalles1/" + (index + 1);
      router.push(direccionPagina);

      /* let direccionPagina: string = "vistaproducto"
      router.push(direccionPagina); */
    }

    async function IniciarData() {
      let token = apiStore.ObtenerToken();
      const promesa = servicioProducto.ObtenerTodosProductos(token);
      let productos = await promesa;
    }

    async function AgregarCarrito(index: number) {
      //Crear un arreglo para recibir los datos del producto
      //para llenar el carrito necesitamos el
      //id del producto,
      //el id del cliente,
      //cantidad de productos que vamos a llevar
      //1 correo, 2 google, 3 facebook
      let usuario;
      switch (store.ObtenerProovedor) {
        case 1:
          usuario = await storeCorreo.ObtenerUsuarioActual();
          break;
        case 2:
          usuario = await storeGoogle.ObtenerUsuarioActual();
          break;
        case 3:
          usuario = await storeFacebook.ObtenerUsuarioActual();
          break;
      }
      //const usuario = await store.ObtenerUsuarioActual();

      if (usuario) {
        try {
          let data;
          let carrito = {
            cantidad: 1,
            idProducto: tasks.value[index].idProducto,
            uid: store.ObtenerUid(),
          };

          let url = apiStore.urlBackendElegida + "api/Carrito/AgregarCarrito";

          apiStore.EnviarPeticion(url, "POST", carrito);

        } catch (error) {
          console.error("Error: " + error);
        }
      }
    }

    const EncontrarIndice = (
      producto: ProductoClase,
      arreglo: Array<ProductoClase>
    ) => {
      let x = 0, indice, coincidenDatos;
      do {
        coincidenDatos = arreglo[x].titulo == producto.titulo;
        if (coincidenDatos) {
          indice = x;
        }
        x++;
      } while (!coincidenDatos);
      return indice;
      /* let x, indice;
      for (x = 0; x < arreglo.length; x++) {
        if (arreglo[x].titulo == producto.titulo) {
          indice = x;
        }
      } */
    };

    function RetornarPrecioFormateado(precio: number) {
      //convertir el entero a string

      const formatterPeso = new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0,
      });
      return formatterPeso.format(precio);
    }

    function AgregarImagenLista(id: number) {
      return tasks.value[id].imagen;
    }

    //Retornar los objetos
    return {
      /* Retornar variables */
      /* nombre,
      pais,
      municipio,
      direccion,
      telefono,
      departamento,
      tarjeta, */
      matMenu,
      j,
      pagina,
      tamano,
      cantidad,
      total_compra,
      id_producto,
      indice_editar,
      tab,
      color,
      titulo,
      ultimo,
      url_image,
      buscar,
      card,
      dense,
      lista,
      editar,
      bluetooth,
      denseOpts,
      mobileData,
      fotos,
      comprados,
      opciones,
      options,
      tasks,
      store,
      router,
      route,
      editedItem,

      /* Retornar metodos */
      VerDetalles,
      IniciarData,
      AgregarCarrito,
      EncontrarIndice,
      RetornarPrecioFormateado,
      AgregarImagenLista,
    };
  },
});
</script>

<style scoped>
* {
  color: rgb(255, 255, 255);
  box-sizing: border-box;
  margin: 0;
}

header nav ul li a {
  color: rgb(0, 0, 0);
}

body {
  font-family: Arial, Helvetica, Sans-serif;
}

.grid-item1:hover {
  transform: scale(1.1);
}

.grid-item {
  color: rgb(0, 0, 0);
}

@media (min-width: 600px) {
  .wide {
    grid-column: span 2;
  }

  .tall {
    grid-row: span 2;
  }
}
</style>
