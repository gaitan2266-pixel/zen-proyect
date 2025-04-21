<template>
  <q-card bordered class="row">
    <div class="col-xl-1 col-lg-12 col-md-12 col-sm-12 col-xs-12"></div>
    <div class="col-xl-10 col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pa-md">
      <div class="row">
        <div class="col-xl-9 col-lg-9 col-md-9 col-sm-12 col-xs-12">
          <div class="row">

            <q-card class="col-xl-2 col-lg-2 col-md-2 col-sm-0 col-xs-0 q-pa-md" v-if="$q.screen.width >= 1027">
              <q-card class="column caja-producto" style="height: 15vh" v-for="index in tamano" :key="index">
                <!-- caja-producto -->
                <!--  <div class="caja-interna">
                  <q-img class="imagen-producto" @click="AgregarImagenEditar(index - 1)"
                    :src="RetornarImagen(index - 1)" />
                </div> -->

                <div class="col">
                  <q-img fit="cover" class="imagen-producto" @click="AgregarImagenEditar(index - 1)"
                    :src="RetornarImagen(index - 1)" width="100%" height="98%" />
                </div>

                <!-- <div width="100%" height="100px">
                  <div>
                    <q-img class="imagen-producto" width="100%" height="200px" @click="AgregarImagenEditar(index - 1)"
                      :src="RetornarImagen(index - 1)" />
                  </div>
                  <q-separator />
                </div> -->
              </q-card>
            </q-card>



            <q-card bordered
              class="caja-principal col-xl-10 col-lg-10 col-md-10 col-sm-12 col-xs-12 q-pa-md justify-center items-center content-center">

              <q-card-section>
                <div class="row">
                  <q-card class="imagen-principal col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">

                    <q-responsive :ratio="1" class="col" style="max-height: 60vh">
                      <q-card class="column">
                        <q-img class="col" :ratio="1" fit="contain" :src="urlImagen" />

                        <div v-if="$q.screen.width <= 1027">
                          <q-btn round color="blue-10" icon="chevron_left" class="absolute" style="top: 50%; left: 2%;
                          " @click="ImagenAnterior()" :size="'sm'" glossy />
                          <q-btn round color="blue-10" icon="chevron_right" class="absolute" style="top: 50%; right: 2%;"
                            @click="ImagenSiguiente()" :size="'sm'" glossy />
                        </div>
                      </q-card>
                    </q-responsive>

                    <!-- para tamanos pequeños -->
                    <!-- <q-responsive :ratio="1" class="col" v-if="$q.screen.width <= 1027" >
                      <q-card class="column">
                        <q-img class="col" :ratio="1" fit="contain" :src="urlImagen" />

                        <q-card-section>
                          <div v-if="$q.screen.width <= 1027">
                          <q-btn fab color="blue-10" icon="chevron_left" class="absolute" style="top: 50%; left: 2%;
                          " @click="ImagenAnterior()" size="xl" glossy />
                          <q-btn fab color="blue-10" icon="chevron_right" class="absolute" style="top: 50%; right: 2%;"
                            @click="ImagenSiguiente()" size="xl" glossy />
                        </div>
                        </q-card-section>
                      </q-card>
                    </q-responsive> -->

                    <!-- para tamano escritorio -->
                    <!--  <q-responsive :ratio="1" class="col" v-if="$q.screen.width >= 1027" style="height: 60vh;" >
                      <q-card class="column">
                        <q-img class="col" :ratio="1" fit="contain" :src="urlImagen" />

                        <q-card-section>
                          <div v-if="$q.screen.width <= 1027">
                          <q-btn fab color="blue-10" icon="chevron_left" class="absolute" style="top: 50%; left: 2%;
                          " @click="ImagenAnterior()" size="xl" glossy />
                          <q-btn fab color="blue-10" icon="chevron_right" class="absolute" style="top: 50%; right: 2%;"
                            @click="ImagenSiguiente()" size="xl" glossy />
                        </div>
                        </q-card-section>
                      </q-card>
                    </q-responsive> -->

                    <!-- <q-card-section>
                      <div class="column imagen-principal" style="height: 60vh;">
                        <q-img :ratio="1" fit="fill" class="imagen-principal" height="100%" width="100%" :src="urlImagen"> </q-img>
                        <q-img class="imagen-principal" :ratio="1" fit="contain" :src="urlImagen" />
                        <div v-if="$q.screen.width <= 1027">
                          <q-btn fab color="blue-10" icon="chevron_left" class="absolute" style="top: 50%; left: 2%;
                          " @click="ImagenAnterior()" size="xl" glossy />
                          <q-btn fab color="blue-10" icon="chevron_right" class="absolute" style="top: 50%; right: 2%;"
                            @click="ImagenSiguiente()" size="xl" glossy />
                        </div>
                      </div>
                    </q-card-section> -->


                  </q-card>
                </div>
              </q-card-section>

            </q-card>
          </div>


          <q-card bordered class="col-xl-3 col-lg-3 col-md-3 col-sm-12 col-xs-12 q-pa-md" v-if="$q.screen.width <= 1027">
            <div class="row">
              <q-card bordered class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pa-xl">
                <h5>
                  {{ producto.titulo }} <br />
                  {{ RetornarPrecioFormateado(producto.precio) }}
                </h5>
                <div>
                  <p>Hasta 36 cuotas</p>
                </div>
                <div>
                  <p>Con tu VISA terminada en 8682</p>
                </div>
                <div class="InfoTargeta text-subtitle1">
                  Llega gratis mañana aproximadamente a las 8pm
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

                <div class="column">
                  <q-btn no-caps class="glossy" dark rounded @click="Comprar()" color="blue-7" label="Comprar ahora" />
                  <q-btn no-caps class="glossy" dark rounded @click="AgregarCarrito()" color="blue-7"
                    label="Agregar al carrito" />
                </div>
              </q-card>
            </div>
          </q-card>


          <!-- caracteristicas y descripcion -->
          <q-card bordered class="row q-pa-md">

            <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <div class="q-pa-lg text-subtitle1">
                <div class="text-h5">Caracteristicas</div>
                <br />{{ producto.descripcion }}
              </div>
            </div>
          </q-card>

          <q-card bordered class="row q-pa-md">
            <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <div class="q-pa-lg text-subtitle1">
                <div class="text-h5">Descripcion</div>
                <br />{{ producto.descripcion }}
              </div>
            </div>
          </q-card>


        </div>

        <q-card bordered class="col-xl-3 col-lg-3 col-md-3 col-sm-12 col-xs-12 q-pa-md" v-if="$q.screen.width >= 1027">
          <div class="row">
            <q-card bordered class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pa-xl">
              <h5>
                {{ producto.titulo }} <br />
                {{ RetornarPrecioFormateado(producto.precio) }}
              </h5>
              <div>
                <p>Hasta 36 cuotas</p>
              </div>
              <div>
                <p>Con tu VISA terminada en 8682</p>
              </div>
              <div class="InfoTargeta text-subtitle1">
                Llega gratis mañana aproximadamente a las 8pm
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

              <div class="column">
                <q-btn no-caps class="glossy full-width" dark rounded @click="Comprar()" color="blue-7"
                  label="Comprar ahora" />
                <q-btn no-caps class="glossy full-width" dark rounded @click="AgregarCarrito()" color="blue-7"
                  label="Agregar al carrito" />
              </div>
            </q-card>
          </div>
        </q-card>
      </div>
    </div>
    <div class="col-xl-1 col-lg-12 col-md-12 col-sm-12 col-xs-12"></div>
  </q-card>
</template>

<script lang="ts">
import { useRoute, useRouter } from "vue-router";

import Carrito from "src/clases/Carrito";
import CarritoUid from "src/clases/CarrituoUid"


import ProductoClase from "src/clases/Producto";

import { FirebaseStore } from "src/stores/FirebaseStore";

import { defineComponent, reactive, ref, onBeforeMount } from "vue";
import ServicioProducto from "src/servicios/ServicioProducto";
import ServicioImagen from "src/servicios/ServicioImagen";
import { ApiStore } from "src/stores/ApiStore";

export default defineComponent({
  name: "Detalles1",
  created() { },
  setup(props) {
    /* const $q = useQuasar(); */

    onBeforeMount(async () => {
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

    //let direcciones: Array<string> = reactive([]);
    const servicioImagenes = new ServicioImagen();
    const direcciones = servicioImagenes.ObtenerDireccionImagenes();

    const options = reactive(["Amarillo", "Azul", "Verde", "Rojo"]);

    //Objetos
    const res = reactive({});
    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    const apiStore = ApiStore();
    const editedItem = reactive({});

    //const producto: ProductoClase = reactive(new ProductoClase());
    const servicioProducto = new ServicioProducto();
    const producto = servicioProducto.ObtenerProducto();

    const productoRecibido: ProductoClase = reactive(new ProductoClase());

    //Definicion de Metodos
    function ImagenAnterior() {
      if (urlImagen.value == direcciones.value[0]) {
        indiceImagenActualProducto.value = direcciones.value.length - 1;
        urlImagen.value = direcciones.value[indiceImagenActualProducto.value];
      } else if (indiceImagenActualProducto.value > 0) {
        indiceImagenActualProducto.value--;
        urlImagen.value = direcciones.value[indiceImagenActualProducto.value];
      }
    }

    function ImagenSiguiente() {
      if (indiceImagenActualProducto.value < direcciones.value.length) {
        urlImagen.value = direcciones.value[indiceImagenActualProducto.value];
        indiceImagenActualProducto.value++;
      } else {
        urlImagen.value = direcciones.value[0];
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

        //const carrito = new FormData();
        //Obtener el usuario
        //const uidObtenido = store.ObtenerUid();
        //carritoUid.append("uid", JSON.stringify(uidObtenido));
        //carritoUid.append("uid", uidObtenido);

        //let carrito = new carritoUid();
        /* const carritoBlob: Blob = new Blob([
          JSON.stringify(carrito),
        ]); */
        //let blob = new Blob([carrito], { type: 'application/json' });
        //carritoUid.append("carrito", blob);

        /* const carritoUid = {
          carrito: JSON.stringify(carrito),
          uid: uidObtenido,
        }; */
        console.log("Agregar al carrito");
        console.log("nuevo Uid");
        console.log(store.ObtenerUid());

        /* let carrito = new CarritoUid();
        carrito.cantidad = cantidad.value;
        carrito.idProducto = productoRecibido.idProducto;
        carrito.uid = store.ObtenerUid(); */

        let carrito = {
          cantidad: cantidad.value,
          idProducto: productoRecibido.idProducto,
          uid: store.ObtenerUid(),
        };

        let url = apiStore.urlBackendElegida + "api/Carrito/AgregarCarrito";

        apiStore.EnviarPeticion(url, "POST", carrito);//carrito
      } catch (error) {
        console.error("Error: " + error);
      }
    }

    async function IniciarData(id: any) {
      await servicioProducto
        .ObtenerProductoPeticion(id)
        .then(() => { })
        .then(() => {
          ObtenerImagenes(id);
        })
        .catch(() => console.log("Error en obtener productos"));
    }

    async function ObtenerImagenes(id: any) {
      try {
        await servicioImagenes.ObtenerDireccionImagenesPeticion(id);
        direcciones.value.unshift(producto.value.imagen);
        urlImagen.value = producto.value.imagen;
        tamano.value = direcciones.value.length;
      } catch (error) {
        console.error("Error en obtener imagenes: " + error);
      }
    }

    function CantidadPlus() {
      if (cantidad.value < producto.value.cantidad) {
        cantidad.value = cantidad.value + 1;
      }
    }

    function CantidadDecrease() {
      if (cantidad.value > 1) {
        cantidad.value = cantidad.value - 1;
      }
    }

    function AgregarImagenEditar(id: number) {
      urlImagen.value = direcciones.value[id];
    }

    function RetornarImagen(index: number) {
      return direcciones.value[index];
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


.imagen-principal,
.caja-producto,
.imagen-producto {
  border-radius: 8%;
}


.caja-producto {
  display: flex;
  flex-flow: column;
  height: 100%;
  width: 100%;
}

.caja-interna {
  background-color: brown;
  width: 100%;
  height: 25%;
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
