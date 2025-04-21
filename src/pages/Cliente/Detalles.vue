<template>
  <q-card bordered class="row">
    <div class="col-xl-9 col-lg-9 col-md-9 col-sm-12 col-xs-12">
      <!-- 9 -->

      <div class="row">
        <q-card bordered
          class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pa-md justify-center items-center content-center">
          <q-img height="600px" width="100%" :src="urlImagen" />
        </q-card>
      </div>

      <div class="row items-start q-pa-md">
        <!-- my-content (task, index) in tamano-->
        <q-card rounded v-for="index in tamano" :key="index"
          class="col-xl-2 col-lg-2 col-md-4 col-sm-6 col-xs-12 grid-item1 q-pa-md">
          <div width="100px" height="100px">
            <div>
              <q-img width="100%" height="200px" @click="AgregarImagenEditar(index - 1)"
                :src="RetornarImagen(index - 1)" />
            </div>

            <q-separator />
          </div>
        </q-card>
      </div>
      <q-card class="row q-pa-md">
        <div class="col-xl-9 col-lg-9 col-md-12 col-sm-12 col-xs-12">
          <div class="q-pa-lg text-subtitle1">
            <div class="text-h5">Caracteristicas</div>
            <br />{{ producto.descripcion }}
          </div>
        </div>
      </q-card>

      <q-card class="row q-pa-md">
        <div class="col-xl-9 col-lg-9 col-md-12 col-sm-12 col-xs-12">
          <div class="q-pa-lg text-subtitle1">
            <div class="text-h5">Descripcion</div>
            <br />{{ producto.descripcion }}
          </div>
        </div>
      </q-card>
    </div>

    <q-card bordered class="col-xl-3 col-lg-3 col-md-3 col-sm-12 col-xs-12 q-pa-md">
      <h5>
        {{ producto.titulo }} <br />
        $ {{ producto.precio }}
      </h5>
      <div>
        <p>Hasta 36 cuotas</p>
      </div>
      <div>
        <p>Con tu VISA terminada en 8682</p>
      </div>
      <div class="InfoTargeta">
        Llega gratis entre el martes y el viernes 17 de diciembre
      </div>
      <div class="">Beneficio de mercado puntos</div>
      <br />
      <div>
        <q-btn-dropdown no-caps color="info" label="Escoja el color">
          <q-list>
            <q-item clickable v-close-popup>
              <q-item-section>
                <q-item-label>Blanco</q-item-label>
              </q-item-section>
            </q-item>

            <q-item clickable v-close-popup>
              <q-item-section>
                <q-item-label>Negro</q-item-label>
              </q-item-section>
            </q-item>

            <q-item clickable v-close-popup>
              <q-item-section>
                <q-item-label>Azul</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </div>
      <br />
      <div class="row">
        <div class="col-6">
          <q-field rounded color="info" filled hint="" :dense="dense">
            <template class="bg-blue-2" v-slot:control>
              <div class="self-center full-width no-outline" tabindex="0">
                Digite la cantidad <br />
                {{ producto.cantidad }} unidades disponibles
              </div>
            </template>
          </q-field>
        </div>

        <div class="col-6">
          <q-input color="info" v-model="cantidad" filled rounded style="max-width: 200px" />
          <div class="row">
            <div
              class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 self-center justify-center items-center content-center text-center">
              <q-btn @click="CantidadDecrease()" class="glossy" color="info" rounded label="-" :size="'sm'" />
            </div>
            <div
              class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 self-center justify-center items-center content-center text-center">
              <q-btn @click="CantidadPlus()" class="glossy" rounded color="info" label="+" :size="'sm'" />
            </div>
          </div>
        </div>
      </div>

      <br />

      <div class="text-center">
        <q-btn class="glossy" dark rounded icon="shopping_cart" @click="Comprar()" color="blue-7" label="Comprar ahora" />
        <q-btn class="glossy" dark rounded icon="shopping_cart" @click="AgregarCarrito()" color="blue-7"
          label="Agregar al carrito" />
      </div>
    </q-card>
  </q-card>
</template>

<script lang="ts">
import { useRoute } from "vue-router";

import { useRouter } from "vue-router";

import Carrito from "src/clases/Carrito";

import ProductoClase from "src/clases/Producto";

import { FirebaseStore } from "src/stores/FirebaseStore";

import { defineComponent, reactive, ref, onBeforeMount } from "vue";
import { ApiStore } from "src/stores/ApiStore";

export default defineComponent({
  name: "Detalles",
  created() { },
  setup(props) {
    /* const $q = useQuasar(); */

    onBeforeMount(() => {
      IniciarData(id);
    });

    //Definicion de variables reactivas primitivas
    //Numeros
    const slide = ref(1);
    const tamano = ref(0);
    const cantidad = ref(1);
    const idProductoRecibido = ref(0);
    const tamanoImagenPrincipal = ref(1000);
    const indiceImagenActualProducto = ref(1);

    //String
    const color = ref("");
    const urlImagen = ref("");

    //Boolean
    const dense = ref(false);
    const denseOpts = ref(false);

    //Definicion de variables reactivas no primitivas
    //Arreglos
    const { id } = useRoute().params;
    const opciones = reactive(["1", "2", "3", "4"]);
    let direcciones: Array<string> = reactive([]);
    const options = reactive(["Amarillo", "Azul", "Verde", "Rojo"]);

    //Objetos
    const res = reactive({});
    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    const apiStore = ApiStore();
    const editedItem = reactive({});
    const producto: ProductoClase = reactive(new ProductoClase());
    const productoRecibido: ProductoClase = reactive(new ProductoClase());

    //Definicion de Metodos
    function ImagenAnterior() {
      if (urlImagen.value == direcciones[0]) {
        indiceImagenActualProducto.value = direcciones.length - 1;
        urlImagen.value = direcciones[indiceImagenActualProducto.value];
      } else if (indiceImagenActualProducto.value > 0) {
        indiceImagenActualProducto.value--;
        urlImagen.value = direcciones[indiceImagenActualProducto.value];
      }
    }

    function ImagenSiguiente() {
      if (indiceImagenActualProducto.value < direcciones.length) {
        urlImagen.value = direcciones[indiceImagenActualProducto.value];
        indiceImagenActualProducto.value++;
      } else {
        urlImagen.value = direcciones[0];
        indiceImagenActualProducto.value = 1;
      }
    }

    function RetornarPrecioFormateado(precio: number) {
      //convertir el entero a string

      const formatterPeso = new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0,
      });
      return formatterPeso.format(precio);
    }

    function AgregarCarrito() {
      try {
        let data;
        let carrito = new Carrito();
        carrito.cantidad = cantidad.value;
        carrito.idProducto = productoRecibido.idProducto;
        let url = apiStore.urlBackendElegida + "api/Carrito/AgregarCarrito";

        apiStore.EnviarPeticion(url, "POST", carrito);
      } catch (error) {
        console.error("Error: " + error);
      }
    }

    async function IniciarData(id: any) {
      //var regex = /(\d+)/g;
      //console.log(parametros.match(regex));
      //let parametros : string = String(useRoute().params);

      let data: any = undefined; //Response,
      let url = apiStore.urlBackendElegida + "api/Producto/ObtenerProducto";

      fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(id),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data !== undefined && data !== null) {
            producto.idProducto = data.idProducto;
            idProductoRecibido.value = data.idProducto;

            producto.imagen = urlImagen.value = data.imagen;
            direcciones.unshift(data.imagen);

            producto.titulo = data.titulo;
            producto.precio = data.precio;
            producto.color = data.color;
            producto.cantidad = data.cantidad;
            producto.descripcion = data.descripcion;
            producto.idEmpresa = data.idEmpresa;
            producto.idCategoria = data.idCategoria;
            producto.imagenes = data.imagenes;
            ObtenerImagenes(id);
          } else {
            router.replace({ path: "/:catchAll(.*)*" });
          }
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }

    async function ObtenerImagenes(id: any) {
      try {
        let data: any;
        let url = apiStore.urlBackendElegida + "api/Imagenes/ObtenerImagenes";

        data = await apiStore.EnviarPeticionRespuesta(url, "POST", id);

        for (let index = 0; index < data.length; index++) {
          direcciones.push(data[index]);
        }

        tamano.value = direcciones.length;
        console;
      } catch (error) {
        console.error("Error: " + error);
      }
    }

    function CantidadPlus() {
      if (cantidad.value < producto.cantidad) {
        cantidad.value = cantidad.value + 1;
      }
    }

    function CantidadDecrease() {
      if (cantidad.value > 1) {
        cantidad.value = cantidad.value - 1;
      }
    }

    function AgregarImagenEditar(id: number) {
      urlImagen.value = direcciones[id];
    }

    function RetornarImagen(index: number) {
      return direcciones[index];
    }

    function Comprar() { }

    return {
      /* retornar variables */
      slide,
      tamano,
      idProductoRecibido,
      indiceImagenActualProducto,
      cantidad,
      tamanoImagenPrincipal,
      color,
      urlImagen,
      dense,
      denseOpts,
      direcciones,
      options,
      opciones,
      producto,
      res,
      productoRecibido,
      editedItem,
      route,
      router,
      store,
      id,

      /* retornar metodos */
      ImagenAnterior,
      ImagenSiguiente,
      RetornarPrecioFormateado,
      AgregarCarrito,
      IniciarData,
      AgregarImagenEditar,
      RetornarImagen,
      ObtenerImagenes,
      CantidadPlus,
      CantidadDecrease,
      Comprar,
    };
  },
});
</script>

<style scoped>
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  grid-auto-rows: minmax(80px, auto);
  gap: 20px;
  padding: 20px;
  grid-auto-flow: dense;
}

.pointerproduct {
  cursor: pointer;
}

.InfoTargeta {
  color: rgb(20, 170, 28);
}

.full {
  width: 100%;
  height: 100%;
}

.contenedor {
  height: 50%;
}
</style>
