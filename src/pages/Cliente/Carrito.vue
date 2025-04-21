<template>
  <div>
    <!-- Espacio al principio de la pagina -->
    <div class="row">&nbsp;&nbsp;&nbsp;</div>
    <div class="row">&nbsp;&nbsp;&nbsp;</div>
    <div class="row">&nbsp;&nbsp;&nbsp;</div>
    <div class="row">&nbsp;&nbsp;&nbsp;</div>
    <!-- Espacio al principio de la pagina -->

    <div class="row">
      <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"></div>
      <q-card class="col-xl-10 col-lg-10 col-md-10 col-sm-12 col-xs-12">
        <div class="row">
          <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <q-tabs v-model="tab" align="left" narrow-indicator class="q-pa-md">
              <q-tab class="text-blue text-bold" name="carrito" label="Carrito" no-caps />
              <q-tab class="text-blue text-bold" name="guardados" label="Guardados" no-caps />
            </q-tabs>
          </div>
        </div>

        <div class="row">
          <q-card class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <q-tab-panels v-model="tab" animated transition-prev="scale" transition-next="scale" class="text-black">
              <q-tab-panel name="carrito">
                <div bordered class="row items-start justify-center" v-for="(task, index) in comprados" :key="index">
                  <div class="col-xl-2 col-lg-2 col-md-2 col-sm-12 col-xs-12">
                    <q-card bordered>
                      <q-img :src="task.imagen" />
                    </q-card>
                  </div>

                  <div class="text-h6 col-xl-7 col-lg-7 col-md-7 col-sm-12 col-xs-12 text-bold">
                    &nbsp;&nbsp;&nbsp;&nbsp; {{ task.titulo }}
                    <div class="row">
                      <div class="col-10">
                        <q-select class="q-pa-md" rounded outlined v-model="task.color" :options="options" v-if="false"
                          label="Color: " stack-label :dense="dense" :options-dense="denseOpts" />
                      </div>
                      <div class="col-2"></div>
                    </div>
                  </div>

                  <div class="col-xl-2 col-lg-2 col-md-2 col-sm-12 col-xs-12 self-center">
                    <div class="row">
                      <div class="col-xl-2 col-lg-2 col-md-1 col-sm-1 col-xs-1"></div>
                      <div class="col-xl-8 col-lg-8 col-md-10 col-sm-10 col-xs-10">
                        <q-input color="info" outlined :dense="true" :size="'xl'" rounded
                          @blur="CorregirUnidades(index, task.unidades)" v-model="task.unidades">
                        </q-input>
                        <div class="row">
                          <div
                            class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 self-center justify-center items-center content-center text-center">
                            <q-btn @click="CantidadDecrease(task, index)" class="glossy" color="black" rounded label="-"
                              :size="'xs'" />
                          </div>
                          <div
                            class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 self-center justify-center items-center content-center text-center">
                            <q-btn @click="CantidadPlus(task, index)" class="glossy" rounded color="black" label="+"
                              :size="'xs'" />
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 text-center">
                            &nbsp;&nbsp;&nbsp;&nbsp;{{ task.cantidad }}
                            disponibles
                          </div>
                        </div>
                      </div>
                      <div class="col-xl-2 col-lg-2 col-md-1 col-sm-1 col-xs-1"></div>
                    </div>
                  </div>

                  <div class="col-xl-1 col-lg-1 col-md-1 col-sm-12 col-xs-12 self-center text-h5 text-bold">
                    &nbsp;{{
                      ObtenerPrecioFormateado(
                        ObtenerPrecioFinal(task.unidades, task.precio)
                      )
                    }}
                  </div>
                </div>

                <div class="col-xl-1 col-lg-2 col-md-1 col-sm-1 col-xs-0"></div>
              </q-tab-panel>
            </q-tab-panels>
          </q-card>
        </div>

        <!-- Espacio para crear los totales del carrito -->
        <div class="row">
          <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <q-card bordered class="row">
              <div class="col-xl-4 col-lg-4 col-md-4 col-sm-12 col-xs-12"></div>
              <div class="col-xl-4 col-lg-4 col-md-4 col-sm-12 col-xs-12"></div>
              <q-card bordered class="col-xl-4 col-lg-4 col-md-4 col-sm-12 col-xs-12">
                <div class="text-h6 text-center">
                  Costo del envío
                  {{ ObtenerPrecioFormateado(ObtenerCostoEnvio()) }}
                </div>
                <div class="text-bold text-h5 text-center text-wrap">
                  Total con envío {{ ObtenerPrecioFormateado(ObtenerTotal()) }}
                </div>

                <!-- Espacio Intermedio -->
                <div class="row">
                  <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
                    &nbsp;
                  </div>
                </div>
                <!-- Espacio Intermedio -->

                <div class="row text-center">
                  <div class="col-12 q-gutter-md text-right">
                    <q-btn no-caps label="Continuar compra" class="glossy" dark rounded color="blue-10" />
                  </div>
                </div>
              </q-card>
            </q-card>
          </div>
        </div>
      </q-card>
      <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"></div>
    </div>

    <!-- Espacio Intermedio -->
    <div class="row">
      <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
        &nbsp;
      </div>
    </div>
    <!-- Espacio Intermedio -->

    <div class="row">
      <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"></div>
      <q-card class="col-xl-10 col-lg-10 col-md-10 col-sm-12 col-xs-12">
        <div class="row">
          <div class="col-3 text-h5 text-bold q-pa-md">Productos Similares</div>
          <div class="col-9"></div>
        </div>

        <div class="row items-start q-pa-md">
          <!-- my-content -->
          <q-card rounded v-for="(task, index) in comprados" :key="index"
            class="col-xl-2 col-lg-2 col-md-4 col-sm-6 col-xs-12 grid-item1 q-pa-md">
            <div>
              <div>
                <q-card bordered>
                  <q-img :src="ObtenerImagen(index)" />
                </q-card>

                <q-card-section>
                  <div class="justify-around">
                    <div class="text-h6">
                      {{ ObtenerPrecioFormateado(task.precio) }}
                    </div>
                    <div class="text-h6">{{ task.titulo }}</div>
                  </div>
                </q-card-section>
              </div>

              <q-separator />

              <q-card-actions>
                <div class="row">
                  <div class="col-auto">
                    <q-btn class="glossy" dark rounded color="blue-7" label="Agregar al carrito" />
                  </div>
                </div>
              </q-card-actions>
            </div>
          </q-card>
        </div>

        <!-- Espacio al final de la pagina -->
        <div class="row">
          <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
            &nbsp;
          </div>
        </div>
        <!-- Espacio al final de la pagina -->
      </q-card>
      <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"></div>
    </div>
  </div>
</template>

<script lang="ts">
import { useRoute } from "vue-router";

import { useRouter } from "vue-router";

import ProductoClase from "src/clases/Producto";

import { FirebaseStore } from "stores/FirebaseStore";

import {
  Auth,
  getAuth,
  NextOrObserver,
  onAuthStateChanged,
} from "firebase/auth";

import { defineComponent, ref, reactive, onMounted, onBeforeMount } from "vue";
import ServicioProducto from "src/servicios/ServicioProducto";
import { ApiStore } from "src/stores/ApiStore";


export default defineComponent({
  name: "Carrito",
  /* created() {
    ObtenerProductos();
  }, */
  setup(props) {
    onBeforeMount(() => {
      //UsuarioAccedioCorrectamente();
      tab.value = "carrito";
      ObtenerProductos();
    });
    onMounted(() => {
      /* tab.value = "carrito";
      ObtenerProductos(); */
    });

    //Definicion de variables reactivas primitivas
    //Numeros
    const total = ref(0);
    const cantidad = ref(0);
    const totalCompra = ref(0);

    //String
    const tab = ref("");
    const name = ref("");
    const nombre = ref("stiwar");
    const pais = ref("Colombia");
    const direccion = ref("Calle10a");
    const municipio = ref("Florencia");
    const departamento = ref("Caqueta");
    const telefono = ref("3508426005");
    const tarjeta = ref("1651610321321");

    //Booleanos
    const dense = ref(false);
    const lista = ref(false);
    const denseOpts = ref(false);

    //Definicion de variables reactivas no primitivas
    //Arreglos
    const cantidades = reactive([{}]);


    //let comprados: Array<ProductoClase> = reactive([]);
    const servicioProducto = new ServicioProducto();
    const comprados = servicioProducto.ObtenerProductos();

    const options = reactive([
      "Rojo",
      "Verde",
      "Azul",
      "Amarillo",
      "Negro",
      "Blanco",
      "Morado",
      "Naranja",
      "Magenta",
      "Cian",
    ]);

    //Objetos
    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    const apiStore = ApiStore();

    //Definicion de metodos
    /* async function ObtenerUsuarioActual() {
      let url = store.urlBackendElegida + "api/Usuario/ObtenerUsuarioActual";
      let usuarioActual = await store.EnviarPeticionRespuesta(url, "GET", null);
      if (usuarioActual.idRol !== 1) {
        store.CerrarSesion();
      }
    } */

    function ObtenerImagen(index: number) {
      return comprados.value[index].imagen;
    }

    async function ObtenerProductos() {
      await servicioProducto.ObtenerProductosCarrito();
      ObtenerCantidad();
    }

    async function ObtenerCantidad() {
      let url = apiStore.urlBackendElegida + "api/Carrito/ObtenerCarrito";
      const usuario = store.ObtenerUsuarioActual();
      const uid = usuario !== null ? store.uid : "";
      let carrito = await apiStore.EnviarPeticionRespuesta(url, "POST", uid);

      for (let index = 0; index < comprados.value.length; index++) {
        comprados.value[index].unidades = carrito[index].cantidad;
      }
    }

    function CantidadDecrease(task: ProductoClase, index: number) {
      if (task.unidades > 1) {
        comprados.value[index].unidades = comprados.value[index].unidades - 1;
      }
    }

    function CantidadPlus(task: ProductoClase, index: number) {
      if (task.unidades < task.cantidad) {
        comprados.value[index].unidades = comprados.value[index].unidades + 1;
      }
    }

    //Corregir para que solo lo haga mientras el numero digitado
    //sea menor al numero disponible de productos
    function ObtenerCostoEnvio() {
      //.cantidad = stock disponible
      //.unidades = unidades que el cliente quiere comprar
      let unidadesTotales = 0;
      for (let index = 0; index < comprados.value.length; index++) {
        unidadesTotales += comprados.value[index].unidades;
      }
      return unidadesTotales * 10000;
    }

    function ObtenerTotal() {
      let total = 0;
      for (let index = 0; index < comprados.value.length; index++) {
        total += comprados.value[index].precio * comprados.value[index].unidades;
      }
      total += ObtenerCostoEnvio();
      return total;
    }

    //Retornar un string con los numeros formateados de 3 en 3
    function ObtenerPrecioFormateado(precio: number) {
      //convertir el entero a string
      let integer: string = "0";
      const formatterPeso = new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0,
      });
      try {
        integer = formatterPeso.format(precio);
      } catch (error) {
        console.error("Error: " + error);
      }
      return integer;
    }

    function ObtenerPrecioFinal(unidades: number, precio: number): number {
      return unidades !== undefined ? unidades * precio : 0;
    }

    function CorregirUnidades(index: number, unidades: number) {
      if (unidades > comprados.value[index].cantidad) {
        comprados.value[index].unidades = comprados.value[index].cantidad;
      } else {
        comprados.value[index].unidades = 1;
      }
    }

    return {
      //Retorno de variables
      total,
      cantidad,
      totalCompra,
      tab,
      name,
      nombre,
      pais,
      direccion,
      municipio,
      departamento,
      telefono,
      tarjeta,
      dense,
      lista,
      denseOpts,
      cantidades,
      comprados,
      options,
      route,
      router,
      store,

      //Retorno de metodos
      //UsuarioAccedioCorrectamente,
      //ObtenerUsuarioActual,
      ObtenerImagen,
      ObtenerProductos,
      ObtenerCantidad,
      CantidadDecrease,
      CantidadPlus,
      ObtenerCostoEnvio,
      ObtenerTotal,
      ObtenerPrecioFormateado,
      ObtenerPrecioFinal,
      CorregirUnidades,
    };
  },
});
</script>

<style scoped>
.container {
  width: 75%;
}

.grid-item1:hover {
  transform: scale(1.1);
}
</style>
