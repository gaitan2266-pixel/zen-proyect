<template>
  <div class="row">
    <div class="col-xl-1 col-lg-1 col-md-1 col-sm-1 col-xs-1"></div>
    <div class="col-xl-10 col-lg-10 col-md-10 col-sm-10 col-xs-10">
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>

      <!-- imagen del producto
        titulo y unidades del producto
      precio
      envio gratis o a cargo del vendedor
      tipo de calidad basica o profesional -->
      <q-btn to="/NewProduct" dark rounded class="glossy" color="blue-8" icon="add" size="md" />
      <div class="row"></div>
      <q-card v-for="(task, index) in tasks" :key="index" bordered class="row q-pa-md">
        <div class="col-xl-4 col-lg-4 col-md-4 col-sm-12 col-xs-12 q-pa-md">
          <!-- imagen y datos del producto -->
          <div class="row">
            <div class="col-xl-10 col-lg-10 col-md-10 col-sm-12 col-xs-12 q-pa-md">
              <!-- imagen del producto -->
              <q-img :src="AgregarImagenLista(index)" />
            </div>
            <div class="col-xl-2 col-lg-2 col-md-2 col-sm-12 col-xs-12 q-pa-md">
              <!-- datos del producto -->
              <div class="text-capitalize text-bold text-black">
                {{ task.titulo }}
                <br />
                {{ task.cantidad }} unidades
              </div>
            </div>
          </div>
        </div>

        <div class="col-xl-2 col-lg-2 col-md-2 col-sm-12 col-xs-12 q-pa-md text-bold">
          &nbsp;&nbsp;Precio
          {{ RetornarPrecioFormateado(task.precio) }}
          <div class="column">
            <q-btn class="glossy" dark rounded color="blue-5" label="Modificar precio" size="sm" />
          </div>
        </div>

        <div class="col-xl-2 col-lg-2 col-md-2 col-sm-12 col-xs-12 q-pa-md text-bold">
          Premium
        </div>

        <div class="col-xl-2 col-lg-2 col-md-2 col-sm-12 col-xs-12 q-pa-md text-bold">
          Envio gratis
        </div>
        <!-- datos del vendedor -->
        <div class="col-xl-2 col-lg-2 col-md-2 col-sm-12 col-xs-12 q-pa-md text-center">
          <q-circular-progress show-value font-size="12px" :value="value" size="50px" :thickness="0.22" color="blue-5"
            track-color="grey-3" class="q-ma-md">
            {{ value }}%
          </q-circular-progress>
          <br />Calidad Profesional<br />

          <q-btn dark rounded color="blue-5" icon="edit" size="xs">
            <q-menu>
              <q-list dense style="min-width: 100px">
                <q-item @click="IrEditarProducto(index)" clickable v-close-popup>
                  Editar
                </q-item>
                <q-item @click="EliminarItem(index)" clickable v-close-popup>
                  Eliminar
                </q-item>
                <q-separator />
                <q-separator />
              </q-list>
            </q-menu>
          </q-btn>
        </div>
      </q-card>
    </div>
    <div class="col-xl-1 col-lg-1 col-md-1 col-sm-0 col-xs-0"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, reactive } from "vue";

import { onAuthStateChanged } from "firebase/auth";

import { getAuth, signOut } from "firebase/auth";

import { useRoute, useRouter } from "vue-router";

import ProductoClase from "src/clases/Producto";

import axios from "axios";
import ServicioProducto from "src/servicios/ServicioProducto";
import { ApiStore } from "src/stores/ApiStore";

import { FirebaseStore } from "src/stores/FirebaseStore";
import { GoogleLoginProviderStore } from "src/stores/GoogleLoginProviderStore";

export default defineComponent({
  name: "Publicaciones",
  created() {
    this.IniciarData();
  },
  setup(props) {
    //Definicion de variables
    const name = ref("Publicaciones");

    //const tasks: Array<ProductoClase> = reactive([]);
    const servicioProducto = new ServicioProducto();
    const tasks = servicioProducto.ObtenerProductos();

    const value = ref(100);

    const firebaseStore = FirebaseStore();
    const googleStore = GoogleLoginProviderStore();
    const router = useRouter();
    const route = useRoute();
    const apiStore = ApiStore();

    /* const categorias = reactive({
      1: "Tecnologia",
      2: "Belleza",
      3: "Farmacia",
      4: "Moda",
      5: "Cocina",
    }); */

    const categorias: Record<number, string> = {
      1: "Tecnologia",
      2: "Belleza",
      3: "Farmacia",
      4: "Moda",
      5: "Cocina",
    };

    //Definicion de metodos
    function EliminarItem(index: number) {
      /* let url = this.$store.state.urlBackendElegida + "api/Producto";
      let id = index+1
      this.EnviarPeticion(url, "DELETE", id); */
    }

    function IrEditarProducto(index: number) {
      let Producto: ProductoClase = tasks.value[index];
      router.push({
        path: "EditProduct",
        query: { ...Producto },
      });
    }

    function AgregarImagenLista(id: number) {
      return tasks.value[id].imagen;
    }

    async function IniciarData() {
      //Necesitamos el id, precio, titulo
      //Obtener solo los productos que pertenecen a ese vendedor
      await servicioProducto.ObtenerProductosEmpresaPeticion();
    }

    /* function ObtenerCategoria(id: number) {
      return id === 1
        ? "Tecnologia"
        : id === 2
          ? "Belleza"
          : id === 3
            ? "Farmacia"
            : id === 4
              ? "Moda"
              : id === 5
                ? "Cocina"
                : "Deporte";
    } */

    function ObtenerCategoria(categoriaId: number) {
      return categorias[categoriaId] || "Deporte";
    }

    function RetornarPrecioFormateado(precio: number) {
      const formatterPeso = new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0,
      });
      return formatterPeso.format(precio);
    }

    function UsuarioAccedioCorrectamente() {
      onAuthStateChanged(firebaseStore.ObtenerAutenticacion(), (user: any) => {
        if (user) {
          const uid = user.uid;
          ObtenerUsuarioActual();
          IniciarData();
        } else {
          if (route.path !== "/Login") {
            router.replace("/Login");
          }
        }
      });
    }

    async function ObtenerUsuarioActual() {
      let url = apiStore.urlBackendElegida + "api/Usuario/ObtenerUsuarioActual";

      let usuarioActual = await apiStore.EnviarPeticionRespuesta(url, "GET", null);
      if (usuarioActual.idRol !== 2) {
        CerrarSesion();
      }
    }

    function CerrarSesion() {
      firebaseStore.CerrarSesion();
    }

    return {
      name,
      tasks,
      value,
      firebaseStore,
      route,
      router,
      EliminarItem,
      IrEditarProducto,
      AgregarImagenLista,
      IniciarData,
      ObtenerCategoria,
      RetornarPrecioFormateado,
      UsuarioAccedioCorrectamente,
      ObtenerUsuarioActual,
      CerrarSesion,
    };
  },
});
</script>

<style scoped></style>
