<template>
  <div class="row justify-around q-pa-md">
    <div class="col-xl-3 col-lg-3 col-md-2 col-sm-2 col-xs-0"></div>
    <div class="col-xl-6 col-lg-6 col-md-8 col-sm-8 col-xs-12">
      <div class="row">
        <q-card
          rounded
          class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pa-md"
        >
          <div class="text-h5 text-bold text-strong text-center q-pa-md">
            Editar Producto
          </div>

          <q-separator />

          <q-input
            class="q-pa-md"
            v-model="editedItem.titulo"
            label="Añade un Titulo"
            color="blue-7"
          />

          <q-separator />

          <q-editor
            toolbar-rounded
            class="q-pa-md"
            color="blue-7"
            v-model="editedItem.descripcion"
            label="Añade una descripcion"
          />

          <q-separator />

          <q-input
            class="q-pa-md"
            v-model="editedItem.precio"
            label="Añade el Precio"
            color="blue-7"
          />

          <q-separator />

          <q-input
            class="q-pa-md"
            v-model="editedItem.cantidad"
            label="Digite la cantidad"
            color="blue-7"
          />

          <q-separator />

          <q-select
            class="q-pa-md"
            filled
            v-model="editedItem.color"
            :options="opcionesColor"
            label="Escoja el Color: "
            stack-label
            :dense="dense"
            :options-dense="denseOpts"
            color="blue-7"
          />

          <q-separator />

          <q-select
            class="q-pa-md"
            filled
            v-model="editedItem.idCategoria"
            :options="opcionesCategoria"
            label="Seleccione la Categoria: "
            stack-label
            :dense="dense"
            :options-dense="denseOpts"
            color="blue"
          />

          <q-separator />

          <q-btn
            @click="EditarItem()"
            class="glossy"
            dark
            rounded
            label="Modificar"
            color="blue-7"
          />

          <q-separator />
        </q-card>
      </div>
    </div>
    <div class="col-xl-3 col-lg-3 col-md-2 col-sm-2 col-xs-0 q-pa-md"></div>
  </div>
</template>

<script lang="ts">
import { onAuthStateChanged } from "firebase/auth";
import { defineComponent, ref, reactive, onBeforeMount } from "vue";

import { FirebaseStore } from "stores/FirebaseStore";

import { useRoute, useRouter } from "vue-router";

import ProductoClase from "src/clases/Producto";
import { ApiStore } from "src/stores/ApiStore";

export default defineComponent({
  name: "EditProduct",
  created() {},
  setup(props) {
    onBeforeMount(() => {
      UsuarioAccedioCorrectamente();
      //producto = route.query.producto;
      let productoQuery: any = route.query.producto;
      let productoRecibido: ProductoClase = productoQuery as ProductoClase;
      editedItem.idProducto = productoRecibido.idProducto;
      editedItem.imagen = productoRecibido.imagen;
      editedItem.titulo = productoRecibido.titulo;
      editedItem.precio = productoRecibido.precio;
      editedItem.color = productoRecibido.color;
      editedItem.cantidad = productoRecibido.cantidad;
      editedItem.unidades = productoRecibido.unidades;
      editedItem.descripcion = productoRecibido.descripcion;
      editedItem.idEmpresa = productoRecibido.idEmpresa;
      editedItem.idCategoria = productoRecibido.idCategoria;
      editedItem.imagenes = productoRecibido.imagenes;
    });

    //Definicion de variables
    const cantidad = ref(undefined);

    const color = ref("");
    const descripcion = ref("");

    const dense = ref(false);
    const denseOpts = ref(false);

    const producto: ProductoClase = reactive(new ProductoClase());
    const editedItem: ProductoClase = reactive(new ProductoClase());
    const categoria = ref("");

    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    const apiStore = ApiStore();

    const opcionesCategoria = reactive([
      "Tecnologia",
      "Belleza",
      "Farmacia",
      "Moda",
      "Cocina",
      "Deporte",
    ]);
    const opcionesColor = reactive([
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

    //Definicion de metodos
    async function UsuarioAccedioCorrectamente() {
      //const auth = getAuth();

      onAuthStateChanged(store.ObtenerAutenticacion(), (user: any) => {
        if (user) {
          const uid = user.uid;
          ObtenerUsuarioActual();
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
        if (route.path !== "/") {
          router.replace("/");
        }
      }
    }

    function ObtenerIdCategoria(categoria: string): number {
      return categoria === "Tecnologia"
        ? 1
        : categoria === "Belleza"
        ? 2
        : categoria === "Farmacia"
        ? 3
        : categoria === "Moda"
        ? 4
        : categoria === "Cocina"
        ? 5
        : 6;
    }

    function ObtenerCategoria(id: number) {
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
    }

    function EditarItem() {
      //let isstring = typeof editedItem.idCategoria ? true: false;
      //let idCategoria: number = ObtenerIdCategoria();
      //editedItem.idCategoria = idCategoria;

      editedItem.descripcion = RemoveTags(editedItem.descripcion);

      let url = apiStore.urlBackendElegida + "api/Producto";

      apiStore.EnviarPeticion(url, "PUT", editedItem);
    }

    function RemoveTags(html: string): string {
      let retorna: string = "";
      if (html === null || html === "") retorna = "";
      else retorna = html.toString();
      retorna = html.replace(/(<([^>]+)>)/gi, "");
      return retorna;
    }

    return {
      cantidad,
      color,
      dense,
      denseOpts,
      descripcion,
      producto,
      editedItem,
      opcionesCategoria,
      opcionesColor,
      ObtenerUsuarioActual,
      ObtenerIdCategoria,
      ObtenerCategoria,
      EditarItem,
      RemoveTags,
      UsuarioAccedioCorrectamente,
    };
  },
});
</script>

<style scoped>
.cargador {
  width: 100%;
}
</style>
