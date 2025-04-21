<template>
  <div class="row">
    <div class="col-xl-0 col-lg-0 col-md-0 col-sm-0 col-xs-0"></div>
    <div class="q-pa-md col-xl-11 col-lg-11 col-md-11 col-sm-12 col-xs-12">
      <!-- Seleccionar usuarios por medio de su usuario o correo -->
      <div class="row">
        <div class="q-pa-md col-xl-3 col-lg-3 col-md-3 col-sm-12 col-xs-12">
          <q-select color="blue-7" v-model="modelUsuarios" :options="nombreUsuarios" label="Seleccione un usuario"
            @update:model-value="CargarDatosUsuario" />
        </div>
      </div>

      <div class="row">
        <div class="q-pa-md col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
          <q-card bordered>
            <!-- Si el objeto no esta vacio entonces
            mostrar los datos del usuario -->
            <div class="row" v-if="Object.keys(usuarioSeleccionado).length !== 0">
              <div class="q-pa-md col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
                Rol del usuario:
                {{ ObtenerRol(usuarioSeleccionado.idUsuario) }} <br />
                IdUsuario: {{ usuarioSeleccionado.idUsuario }}, <br />
                Usuario: {{ usuarioSeleccionado.usuario }}, <br />
                Celular: {{ usuarioSeleccionado.celular }} <br />
              </div>
            </div>
          </q-card>

          <!-- Mostrar los Domicilios de los usuarios -->
          <q-expansion-item dark dense icon="explore" expand-separator caption="Domicilio(s)"
            style="border-radius: 30px" expand-icon-class="text-white" class="shadow-1 overflow-hidden"
            header-class="bg-blue-8 text-white" v-if="ObtenerRol(usuarioSeleccionado.idRol) !== 'Administrador'">
            <!-- Mostrar los Domicilios de los usuarios dentro de una tabla -->
            <q-table :columns="columnsDomicilio" :rows="domicilios" row-key="idDomicilio"
              v-model:selected="domiciliosSeleccionados" selection="multiple"
              no-data-label="Sin Domicilios Por favor seleccione un usuario" />

            <!-- Domicilios Seleccionados {{ domiciliosSeleccionados }}<br /> -->
            <!-- Boton para seleccionar las opciones de los domicilios -->
            <q-btn-dropdown auto-close color="blue-8" rounded no-caps label="Opciones">
              <!-- Lista para representar los botones CRUD de domicilio -->
              <q-list>
                <q-item class="column">
                  <q-btn class="glossy" color="blue-8" label="Añadir Nueva Direccion"
                    @click="(dialogoDomicilio = true), (crear = true)" rounded no-caps />
                  <q-btn class="glossy" color="blue-8" label="Actualizar esta Direccion" @click="ActualizarDomicilio()"
                    rounded no-caps />
                  <q-btn class="glossy" color="blue-8" label="Borrar Seleccionado" @click="BorrarDomicilio()" rounded
                    no-caps />
                </q-item>
              </q-list>
            </q-btn-dropdown>
          </q-expansion-item>

          <!-- Ventana para modificar el domicilio del usuario con mapa -->
          <q-dialog v-model="dialogoDomicilio">
            <ComponenteDomicilio :crear="crear" :domicilio="domiciliosSeleccionados[0]"
              :usuarioSeleccionado="usuarioSeleccionado" />
          </q-dialog>

          <!-- Mostrar los Productos de las empresas -->
          <q-expansion-item dark dense icon="explore" expand-separator caption="Producto(s)" style="border-radius: 30px"
            expand-icon-class="text-white" class="shadow-1 overflow-hidden" header-class="bg-blue-8 text-white"
            v-if="ObtenerRol(usuarioSeleccionado.idRol) === 'Empresa'">
            <!-- Mostrar los Productos de las empresas en una tabla -->
            <q-table :rows="productos" :columns="columnsProducto" selection="multiple" row-key="idProducto"
              v-model:selected="productosSeleccionados" @row-click="ClickProducto"
              no-data-label="Sin Productos para mostrar" />
            <!-- Dialogo para mostrar todo el contenido del producto con
            sus detalles -->
            <q-dialog v-model="dialogoProducto">
              <q-card bordered class="my-card">
                <q-card bordered class="my-card">
                  <!-- <q-img :src="productoSeleccionado.imagen" /> -->
                  <q-img :src="imagenActualProducto" />
                </q-card>

                <div class="row">
                  <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
                    <div class="text-center">
                      <!-- Crear un boton para ir a la imagen anterior -->
                      <q-btn class="glossy" color="blue-8" icon="arrow_back_ios" size="xs" @click="ImagenAnterior()" />
                      <!-- Crear un boton para ir a la imagen anterior -->
                      <q-btn class="glossy" color="blue-8" icon="arrow_forward_ios" size="xs"
                        @click="ImagenSiguiente()" />
                    </div>
                  </div>
                </div>

                <q-card-section>
                  <div class="row no-wrap items-center">
                    <div class="col text-h6 ellipsis">
                      {{ productoSeleccionado.titulo }} <br />
                      Categoria:
                      {{ ObtenerCategoria(productoSeleccionado.idCategoria) }}
                    </div>
                  </div>
                </q-card-section>

                <q-card-section class="q-pt-none">
                  <div class="text-subtitle1">
                    Precio: {{ productoSeleccionado.precio }}
                  </div>
                  <div class="text-caption text-grey">
                    <!-- Descripcion: {{ productoSeleccionado.descripcion }}<br /> -->
                    Descripcion: {{ productoSeleccionado.descripcion }} Color:
                    {{ productoSeleccionado.color }}
                  </div>
                </q-card-section>
                <q-separator />
              </q-card>
            </q-dialog>

            <!-- Opciones para modificar el producto -->
            <div class="self-end">
              <q-btn-dropdown auto-close color="blue-8" rounded no-caps label="Opciones">
                <!-- Lista para modificar el producto por medio del crud -->
                <q-list>
                  <q-item class="column">
                    <q-btn class="glossy" color="blue-8" label="Añadir Nuevo Producto" @click="NuevoProducto()" no-caps
                      rounded />
                    <q-btn class="glossy" color="blue-8" label="Actualizar este Producto" @click="ActualizarProducto()"
                      no-caps rounded />
                    <q-btn class="glossy" color="blue-8" label="Borrar Seleccionado" @click="BorrarProducto()" no-caps
                      rounded />
                  </q-item>
                </q-list>
              </q-btn-dropdown>
            </div>

            <!-- componente para crear y actualizar un producto -->
            <!-- crearActualizarProducto -->
            <q-dialog v-model="store.maximizarVentanaProducto" :maximized="true">
              <!-- Enviar informacion del producto que queremos actualizar -->
              <ComponenteProducto :crear="crearProducto" :producto="productosSeleccionados[0]"
                :usuarioSeleccionado="usuarioSeleccionado">
              </ComponenteProducto>
            </q-dialog>
          </q-expansion-item>
        </div>
      </div>

      <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <div class="row">&nbsp;&nbsp;&nbsp;</div>
        <div class="row">&nbsp;&nbsp;&nbsp;</div>
        <div class="row">&nbsp;&nbsp;&nbsp;</div>
        <div class="row">&nbsp;&nbsp;&nbsp;</div>
      </div>
    </div>
    <div class="col-xl-2 col-lg-2 col-md-2 col-sm-2 col-xs-12"></div>
  </div>
</template>

<script lang="ts">
import ProductoClase from "src/clases/Producto";

import { useRoute, useRouter } from "vue-router";

import DomicilioClase from "src/clases/Domicilio";

import UbicacionClase from "src/clases/Ubicacion";

import { onAuthStateChanged } from "firebase/auth";

import { FirebaseStore } from "stores/FirebaseStore";

import { defineComponent, ref, reactive, onBeforeMount } from "vue";

import ComponenteProducto from "components/CrearActualizarProducto.vue";

import ComponenteDomicilio from "components/CrearActualizarDomicilio.vue";

import ServicioUsuario from "src/servicios/ServicioUsuario";

import ServicioDomicilio from "src/servicios/ServicioDomicilio";

import ServicioProducto from "src/servicios/ServicioProducto";

import ServicioImagen from "src/servicios/ServicioImagen";
import Position from "src/clases/Position";

import { FacebookAuthProvider } from "firebase/auth";
import { ApiStore } from "src/stores/ApiStore";
import { forEach } from "underscore";

export default defineComponent({
  name: "Principal",
  components: {
    ComponenteProducto,
    ComponenteDomicilio,
  },
  created() {
    //this.UsuarioAccedioCorrectamente();
  },
  setup(props) {
    onBeforeMount(() => {
      GetUsuarios();
    });

    //Definicion de variables reactivas
    //Numeros
    const latitud = ref(1.6236144612112966);
    const longitud = ref(-75.60657254557084);
    const indiceImagenActualProducto = ref(0);

    //String
    let nuevaCiudad = ref("");
    let modelCiudad = ref("");
    let nuevaDireccion = ref("");
    let separator = ref("horizontal");
    let modelUsuarios = ref("Usuarios");
    let imagenActualProducto = ref("");

    //Boolean
    const crear = ref(true);
    const crearProducto = ref(false);
    const dialogoProducto = ref(false);
    const dialogoDomicilio = ref(false);

    //Arreglos
    //const imagenes: Array<ImagenClase> = reactive([]);
    const servicioImagen = new ServicioImagen();
    const imagenes = servicioImagen.ObtenerImagenes();

    //const usuarios: Array<UsuarioClase> = reactive([]);
    const servicioUsuario = new ServicioUsuario();
    const usuarios = servicioUsuario.ObtenerUsuarios();

    //const nombreUsuarios: Array<string> = reactive([]);
    const nombreUsuarios = servicioUsuario.ObtenerNombresUsuarios();

    //const usuarioSeleccionado: UsuarioClase = reactive(new UsuarioClase());
    const usuarioSeleccionado = servicioUsuario.ObtenerUsuario();

    //const productos: Array<ProductoClase> = reactive([]);
    const servicioProducto = new ServicioProducto();
    const productos = servicioProducto.ObtenerProductos();

    //const domicilios: Array<DomicilioUbicacionClase> = reactive([]);
    const servicioDomicilio = new ServicioDomicilio();
    const domicilios = servicioDomicilio.ObtenerDomicilios();

    const productosSeleccionados: Array<ProductoClase> = reactive([]);
    const domiciliosSeleccionados: Array<DomicilioClase> = reactive([]);
    const ciudadesDisponibles: Array<string> = reactive([
      "Bogota",
      "Medellin",
      "Cali",
      "Barranquilla",
    ]);
    const markers: Array<UbicacionClase> = reactive([]);
    const columnsDomicilio = reactive([
      {
        idDomicilio: "idDomicilio",
        name: "idDomicilio",
        field: "idDomicilio",
        label: "idDomicilio",
        sortable: true,
      },
      {
        name: "ciudad",
        field: "ciudad",
        label: "Ciudad",
      },
      {
        name: "direccion",
        field: "direccion",
        label: "Direccion",
      },
      {
        name: "latitud",
        field: "latitud",
        label: "Latitud",
      },
      {
        name: "longitud",
        field: "longitud",
        label: "Longitud",
      },
    ]);
    const columnsProducto = reactive([
      {
        idProducto: "idProducto",
        name: "idProducto",
        field: "idProducto",
        label: "IdProducto",
        sortable: true,
      },
      {
        name: "imagen",
        field: "imagen",
        label: "Imagen",
      },
      {
        name: "titulo",
        field: "titulo",
        label: "Titulo",
      },
      {
        name: "precio",
        field: "precio",
        label: "Precio",
      },
      {
        name: "color",
        field: "color",
        label: "Color",
      },
      {
        name: "cantidad",
        field: "cantidad",
        label: "Cantidad",
      },
      {
        name: "descripcion",
        field: "descripcion",
        label: "Descripcion",
      },
      {
        name: "idEmpresa",
        field: "idEmpresa",
        label: "IdEmpresa",
      },
      {
        name: "idCategoria",
        field: "idCategoria",
        label: "IdCategoria",
      },
      {
        name: "imagenes",
        field: "imagenes",
        label: "Imagenes",
      },
    ]);

    //Objetos
    const item = reactive({});
    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    const apiStore = ApiStore();
    const editedItem = reactive({});
    const center: UbicacionClase = reactive(new UbicacionClase());
    const productoSeleccionado: ProductoClase = reactive(new ProductoClase());


    //Metodos
    function ActualizarDomicilio() {
      if (domiciliosSeleccionados.length === 1) {
        dialogoDomicilio.value = true;
        crear.value = false;
      }
    }

    function NuevoProducto() {
      store.maximizarVentanaProducto = true;
      crearProducto.value = true;
    }

    function ActualizarProducto() {
      if (productosSeleccionados.length === 1) {
        store.maximizarVentanaProducto = true;
        crearProducto.value = false;
      }
    }

    function BorrarProducto() {
      if (productosSeleccionados.length === 1) {
      }
    }

    //Quitar metodo por que no se pueden borrar registros
    async function BorrarDomicilio() {
      let url = apiStore.urlBackendElegida + "api/Domicilio/ObtenerIdUbicacion";

      let idDomicilio = domiciliosSeleccionados[0].idDomicilio;
      let idUbicacionn = await apiStore.EnviarPeticionRespuesta(
        url,
        "POST",
        idDomicilio
      );

      let domicilio = {
        idDomicilio: idDomicilio,
        ciudad: modelCiudad,
        direccion: nuevaDireccion,
        idUsuario: usuarioSeleccionado.value.idUsuario,
        idUbicacion: idUbicacionn,
        latitud: latitud,
        longitud: longitud,
      };
      let url2 =
        apiStore.urlBackendElegida + "api/Domicilio/EliminarDomicilioUbicacion";
      apiStore.EnviarPeticion(url2, "DELETE", domicilio);
    }

    async function CargarDatosUsuario() {
      //Vaciar el arreglo domicilios y productos cada vez que cambia de usuario
      domicilios.value.splice(0, domicilios.value.length);
      productos.value.splice(0, productos.value.length);

      await servicioUsuario.ObtenerUsuarioPeticion(modelUsuarios);

      let esAdministrador: boolean = usuarioSeleccionado.value.idRol === 3;
      let idUsuario: number = usuarioSeleccionado.value.idUsuario;

      if (!esAdministrador) {
        if (usuarioSeleccionado.value.idRol == 1) {
          //Si es cliente cargar los domicilios
          ObtenerDomicilios(idUsuario);
        } else if (usuarioSeleccionado.value.idRol == 2) {
          //Si es empresa cargar los domicilios y los productos
          ObtenerDomicilios(idUsuario);
          ObtenerProductos(idUsuario);
        }
      }
    }

    async function ObtenerDomicilios(idUsuario: number) {
      try {
        //Error no se puede leer latitud
        await servicioDomicilio.ObtenerDomiciliosPeticion(idUsuario);

        let posicion: Position = new Position();

        posicion.setLat(parseFloat(domicilios.value[0].latitud));
        posicion.setLng(parseFloat(domicilios.value[0].longitud));

        center.setPosition(posicion);

        let ubicacion = new UbicacionClase();
        ubicacion.setPosition(posicion);
        ubicacion.setTitle(domicilios.value[0].ciudad);
        markers.push(ubicacion);
      } catch (error) {
        console.log("Error en domicilios: ", error);
      }
    }

    async function CargarImagenes() {
      await servicioImagen.ObtenerImagenesCompletaPeticion(
        productoSeleccionado
      );
    }

    async function ObtenerProductos(idEmpresa: number) {
      await servicioProducto.ObtenerProductosPeticion(idEmpresa);
    }

    //Obtener todos los usuarios con todas sus propiedades
    async function GetUsuarios() {
      await servicioUsuario.ObtenerUsuariosPeticion();

      let posicion1: Position = new Position();
      posicion1.setLat(parseFloat("2.9348758774625936"));
      posicion1.setLng(parseFloat("-75.27874052139391"));
      center.setPosition(posicion1);

      let marcador = new UbicacionClase();
      posicion1.setLat(parseFloat("1.6162359720398487"));
      posicion1.setLng(parseFloat("-75.6024955878682"));
      marcador.setPosition(posicion1);
      marcador.setTitle("Florencia");
      markers.push(marcador);
    }

    async function ImagenAnterior() {
      /* Si las imagenes ya han sido cargadas en el lado del cliente */
      if (indiceImagenActualProducto.value == 0) {
        indiceImagenActualProducto.value = imagenes.value.length - 1;
        imagenActualProducto.value =
          imagenes.value[indiceImagenActualProducto.value].direccion;
      } else if (indiceImagenActualProducto.value > 0) {
        indiceImagenActualProducto.value--;
        imagenActualProducto.value =
          imagenes.value[indiceImagenActualProducto.value].direccion;
      }
    }

    async function ImagenSiguiente() {
      if (indiceImagenActualProducto.value < imagenes.value.length) {
        imagenActualProducto.value =
          imagenes.value[indiceImagenActualProducto.value].direccion;
        indiceImagenActualProducto.value++;
      } else {
        imagenActualProducto.value = productoSeleccionado.imagen;
        indiceImagenActualProducto.value = 0;
      }
    }

    function ClickProducto(evt: Event, row: any, index: number) {
      productoSeleccionado.idProducto = row.idProducto;
      productoSeleccionado.imagen = imagenActualProducto.value = row.imagen;
      productoSeleccionado.titulo = row.titulo;
      productoSeleccionado.precio = row.precio;
      productoSeleccionado.color = row.color;
      productoSeleccionado.descripcion = row.descripcion;
      productoSeleccionado.idCategoria = row.idCategoria;

      CargarImagenes();
      dialogoProducto.value = true;
    }

    /*  async function UsuarioAccedioCorrectamente() {
       onAuthStateChanged(store.ObtenerAutenticacion(), (user: any) => {
         if (user) {
           const uid = user.uid;
           GetUsuarios();
         } else {
           if (route.path !== "/Login") {
             router.replace("/Login");
           }
         }
       });
     } */

    async function ObtenerUsuarioActual() {
      let url = apiStore.urlBackendElegida + "api/Usuario/ObtenerUsuarioActual";
      let usuarioActual = await apiStore.EnviarPeticionRespuesta(url, "GET", {});
      if (usuarioActual.idRol !== 3) {
        CerrarSesion();
      }
    }

    function CerrarSesion() {
      store.CerrarSesion;
    }

    function ObtenerCategoria(id: number): string {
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

    function ObtenerRol(id: number): string {
      return id === 1
        ? "Cliente"
        : id === 2
          ? "Empresa"
          : id === 3
            ? "Administrador"
            : "Empleado";
    }

    function ObtenerCorreo(id: number) {
      return usuarios.value[id].usuario;
    }

    return {
      latitud,
      longitud,
      indiceImagenActualProducto,
      nuevaCiudad,
      modelCiudad,
      nuevaDireccion,
      separator,
      imagenActualProducto,
      modelUsuarios,
      crear,
      crearProducto,
      dialogoProducto,
      dialogoDomicilio,
      imagenes,
      usuarios,
      productos,
      domicilios,
      nombreUsuarios,
      productosSeleccionados,
      domiciliosSeleccionados,
      ciudadesDisponibles,
      markers,
      columnsDomicilio,
      columnsProducto,
      item,
      editedItem,
      usuarioSeleccionado,
      productoSeleccionado,
      center,
      store,

      //Retornar Objetos
      ActualizarDomicilio,
      NuevoProducto,
      ActualizarProducto,
      BorrarProducto,
      BorrarDomicilio,
      CargarDatosUsuario,
      ObtenerDomicilios,
      CargarImagenes,
      ObtenerProductos,
      GetUsuarios,
      ImagenAnterior,
      ImagenSiguiente,
      ClickProducto,
      //UsuarioAccedioCorrectamente,
      ObtenerUsuarioActual,
      CerrarSesion,
      ObtenerCategoria,
      ObtenerRol,
      ObtenerCorreo,
    };
  },
});
</script>

<style scoped></style>
