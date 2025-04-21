<template>
  <div class="row">
    <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card
        rounded
        class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pa-md"
      >
        <q-btn class="glossy" rounded color="blue-7" label="X" @click="store.maximizarVentanaProducto = false" />
      </q-card>
      <div class="row">
        <q-card
          rounded
          class="col-xl-4 col-lg-4 col-md-4 col-sm-12 col-xs-12 q-pa-md"
        >
          <div class="row">
            <q-separator />

            <q-input
              class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pa-md"
              v-model="editedItem.titulo"
              label="Añade un Titulo"
              color="blue"
            />

            <q-separator />

            <q-input
              class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pa-md"
              color="blue"
              v-model="editedItem.descripcion"
              filled
              autogrow
              label="Añade una descripcion"
            />

            <q-separator />

            <q-input
              class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pa-md"
              v-model="editedItem.precio"
              label="Digite el Precio"
              color="blue"
            />

            <q-separator />

            <q-input
              class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pa-md"
              v-model="editedItem.cantidad"
              label="Digite la cantidad"
              color="blue"
            />

            <q-separator />

            <q-select
              class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pa-md"
              filled
              v-model="editedItem.color"
              :options="opcionesColor"
              label="Seleccione el Color: "
              stack-label
              :dense="dense"
              :options-dense="denseOpts"
              color="blue"
            />

            <q-separator />

            <q-select
              class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pa-md"
              filled
              v-model="categoria"
              :options="opcionesCategoria"
              label="Seleccione la Categoria: "
              stack-label
              :dense="dense"
              :options-dense="denseOpts"
              color="blue"
            />

            <q-separator />

            <form
              class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pa-md"
              v-if="crear"
              enctype="multipart/form-data"
              novalidate
            >
              <div class="dropbox">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  class="input-file"
                  @change="IniciarCarga($event)"
                />
                <p>
                  {{ mensaje }}
                </p>
              </div>
            </form>

            <q-separator />

            <q-card
              class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12"
              bordered
            >
              <q-card-section>
                <div class="row items-star q-pa-md">
                  <q-card
                    bordered
                    v-for="(task, index) in urlImagen"
                    :key="index"
                    class="col-xl-6 col-lg-6 col-md-6 col-sm-6 col-xs-12 q-pa-md"
                  >
                    <q-img :src="task.direccion">
                      <q-btn
                        class="glossy"
                        dark
                        rounded
                        color="blue-7"
                        label="X"
                        size="xs"
                        @click="EliminarImagen(index)"
                      />
                    </q-img>
                  </q-card>
                </div>
              </q-card-section>
            </q-card>
            <q-separator />
            <q-btn
              @click="AñadirTarea()"
              class="glossy"
              dark
              rounded
              color="blue-7"
              :label="labelProducto"
              no-caps
            />
            <q-separator />
          </div>
        </q-card>

        <!-- Previsualizacion del producto con sus caracteristicas -->
        <q-card bordered class="col-xl-8 col-lg-8 col-md-8 col-sm-12 col-xs-12">
          <div class="row">
            <div class="col-xl-9 col-lg-9 col-md-9 col-sm-12 col-xs-12">
              <div class="row">
                <div
                  class="col-xl-3 col-lg-3 col-md-3 col-sm-0 col-xs-0 q-pa-md justify-center items-center content-center"
                  v-if="$q.screen.width >= 1027"
                >
                  <q-card
                    bordered
                    class="column"
                    v-for="index in urlImagen.length"
                    :key="index"
                  >
                    <div width="100px" height="100px">
                      <div>
                        <q-img
                          width="100%"
                          height="200px"
                          :src="urlImagen[index - 1].direccion"
                          @click="
                            direccionImagenPrincipal =
                              urlImagen[index - 1].direccion
                          "
                        />
                      </div>
                      <q-separator />
                    </div>
                  </q-card>
                </div>
                <q-card
                  bordered
                  class="col-xl-9 col-lg-9 col-md-9 col-sm-12 col-xs-12 q-pa-md justify-center items-center content-center"
                >
                  <div class="row">
                    <div
                      class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12"
                    >
                      <q-img
                        height="800px"
                        width="100%"
                        :src="direccionImagenPrincipal"
                      >
                      </q-img>

                      <q-card-section v-if="$q.screen.width <= 1027">
                        <q-btn
                          fab
                          color="blue-5"
                          icon="chevron_left"
                          class="absolute"
                          style="
                            top: 0;
                            right: +94%;
                            transform: translateX(0%);
                            transform: translateY(-700%);
                          "
                          @click="ImagenAnterior()"
                        />
                        <q-btn
                          fab
                          color="blue-7"
                          icon="chevron_right"
                          class="absolute"
                          style="
                            top: 0pt;
                            right: 0px;
                            transform: translateY(-700%);
                          "
                          @click="ImagenSiguiente()"
                        />
                      </q-card-section>
                    </div>
                  </div>
                </q-card>
              </div>
            </div>

            <q-card
              bordered
              class="col-xl-3 col-lg-3 col-md-3 col-sm-12 col-xs-12 q-pa-md"
            >
              <h5>
                {{ editedItem.titulo }} <br />
                {{ RetornarPrecioFormateado(editedItem.precio) }}
              </h5>
              <div>
                <p>Hasta 36 cuotas</p>
              </div>
              <div>
                <p>Con tu VISA terminada en 8682</p>
              </div>
              <div class="InfoTargeta text-subtitle1">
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
                      <div
                        class="self-center full-width no-outline"
                        tabindex="0"
                      >
                        Digite la cantidad <br />
                        {{ editedItem.cantidad }} unidades disponibles
                      </div>
                    </template>
                  </q-field>
                </div>

                <div class="col-6">
                  <q-input
                    color="info"
                    v-model="cantidad"
                    filled
                    rounded
                    style="max-width: 200px"
                  />
                  <div class="row">
                    <div
                      class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 self-center justify-center items-center content-center text-center"
                    >
                      <q-btn
                        class="glossy"
                        color="info"
                        rounded
                        label="-"
                        :size="'sm'"
                      />
                    </div>
                    <div
                      class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 self-center justify-center items-center content-center text-center"
                    >
                      <q-btn
                        class="glossy"
                        rounded
                        color="info"
                        label="+"
                        :size="'sm'"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <br />

              <div class="text-center">
                <q-btn
                  class="glossy"
                  dark
                  rounded
                  icon="shopping_cart"
                  color="blue-7"
                  label="Comprar ahora"
                />
                <q-btn
                  class="glossy"
                  dark
                  rounded
                  icon="shopping_cart"
                  color="blue-7"
                  label="Agregar al carrito"
                />
              </div>
            </q-card>
          </div>

          <q-card class="row q-pa-md">
            <div class="col-xl-9 col-lg-9 col-md-12 col-sm-12 col-xs-12">
              <div class="q-pa-lg text-subtitle1">
                <div class="text-h5">Caracteristicas</div>
                <br />{{ editedItem.descripcion }}
              </div>
            </div>
          </q-card>

          <q-card class="row q-pa-md">
            <div class="col-xl-9 col-lg-9 col-md-12 col-sm-12 col-xs-12">
              <div class="q-pa-lg text-subtitle1">
                <div class="text-h5">Descripcion</div>
                <br />{{ editedItem.descripcion }}
              </div>
            </div>
          </q-card>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, reactive } from "vue";

import { useRoute, useRouter } from "vue-router";

import { FirebaseStore } from "src/stores/FirebaseStore";

import ProductoClase from "src/clases/Producto";

import ImagenClase from "src/clases/Imagen";

import Usuario from "src/clases/Usuario";

import { onAuthStateChanged } from "firebase/auth";

import {
  getStorage,
  ref as refFirebase,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";

export default defineComponent({
  name: "CrearActualizarProducto",
  created() {},
  props: {
    //Type control style
    crear: {
      type: Boolean,
    },
    producto: {
      type: Object,
    },
    usuarioSeleccionado: {
      type: Usuario,
    },
  },
  setup(props) {
    const indice = ref(0);
    const indiceImagenActualProducto = ref(0);
    const cantidad = ref(0);

    const imagenActual = ref("");
    const labelProducto = ref("Undefined");
    const direccionImagenPrincipal = ref("");
    const categoria = ref("");
    const mensaje = ref(
      "Arrastra tus archivos aqui para comenzar o haga clic para navegar. Las imagenes deben ser mayores a 60 Kilobytes y menores a 3 Mbs"
    );

    const valor = ref(false);
    const dense = ref(false);
    const denseOpts = ref(false);
    const formulario = ref(false);

    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    const promesa = reactive({});
    const editedItem: ProductoClase = reactive(new ProductoClase());

    const files: Array<File> = reactive([]);
    const imagenes = reactive([]);
    const urlImagen: Array<ImagenClase> = reactive([]);
    const urlDescarga: Array<string> = reactive([]);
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
    function RetornarPrecioFormateado(precio: number) {
      //convertir el entero a string

      const formatterPeso = new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0,
      });
      return formatterPeso.format(precio);
    }

    //Revisar que esten todas las variables
    function ImagenAnterior() {
      if (imagenActual.value == urlImagen[0].direccion) {
        indiceImagenActualProducto.value = urlImagen.length - 1;
        imagenActual.value =
          urlImagen[indiceImagenActualProducto.value].direccion;
      } else if (indiceImagenActualProducto.value > 0) {
        indiceImagenActualProducto.value--;
        imagenActual.value =
          urlImagen[indiceImagenActualProducto.value].direccion;
      }
    }

    //Revisar que esten todas las variables
    function ImagenSiguiente() {
      if (indiceImagenActualProducto.value < urlImagen.length) {
        imagenActual.value =
          urlImagen[indiceImagenActualProducto.value].direccion;
        indiceImagenActualProducto.value++;
      } else {
        imagenActual.value = urlImagen[0].direccion;
        indiceImagenActualProducto.value = 1;
      }
    }

    function EliminarImagen(index: number) {
      urlImagen.splice(index, 1);
    }

    function IniciarCarga(evento: any) {
      for (let index = 0; index < evento.target.files.length; index++) {
        files.push(evento.target.files[index]);
      }
      PintarImagenes();
    }

    function PintarImagenes() {
      for (let index = 0; index < files.length; index++) {
        if (ImagenCumpleRequisitos(index)) {
          const reader = new FileReader();
          reader.readAsDataURL(files[index]);
          reader.onload = (e: any) => {
            //let imagen: ImagenClase = e.target.files as ImagenClase;
            if (index == 0) {
              direccionImagenPrincipal.value = e.target.result;
            }
            let imagen: ImagenClase = new ImagenClase();
            imagen.setIdImagen(index);
            imagen.direccion = e.target.result;
            urlImagen.push(imagen);
          };
        }
      }
    }

    function PintarImagen(index: number) {
      if (ImagenCumpleRequisitos(index)) {
        const reader = new FileReader();
        reader.readAsDataURL(files[index]);
        reader.onload = (e: any) => {
          let imagen = e.target.result as ImagenClase;
          urlImagen.push(imagen);
        };
      }
    }

    //Este metodo es para saber si una imagen es valida
    //la imagen debe tener una anchura de 1200px y una altura de 600px
    //Su peso debe ser mayor a 60kb y menor a 2mbs
    function ImagenCumpleRequisitos(index: number) {
      let imagen: File = files[index];
      let valido = false;
      let tamanoMaximo = 3100000; //3 mbs
      let tamanoMinimo = 60000; //60 kb
      if (imagen.type === "image/png") {
        if (imagen.size >= tamanoMinimo && imagen.size <= tamanoMaximo) {
          valido = true;
        }
      }
      return valido;
    }

    async function ObtenerUsuarioActual() {
      let url = store.urlBackendElegida + "api/Usuario/ObtenerUsuarioActual";

      let usuarioActual = await store.EnviarPeticionRespuesta(url, "GET", null);

      if (usuarioActual.idRol !== 2) {
        if (route.path !== "/Login") {
          router.replace("/Login");
        }
      }
      return usuarioActual;
    }

    async function SubirImagenes() {
      const storage = getStorage();

      let nuevo: Array<File> = [];

      for (let index = 0; index < files.length; index++) {
        if (ImagenCumpleRequisitos(index)) {
          nuevo.push(files[index]);
        }
      }

      let usuarioActual = await ObtenerUsuarioActual();
      let idUsuario = usuarioActual.idUsuario;

      let direccionNube = "images/" + idUsuario + "/";
      let indice = 1;

      for (let index = 0; index < nuevo.length; index++) {
        //@type {any}
        const metadata = {
          contentType: nuevo[index].type,
        };

        let archivo: File = files[index];

        let direccion: string = direccionNube + archivo.name;

        const referencia = refFirebase(storage, direccion);
        const uploadTask = uploadBytesResumable(referencia, archivo, metadata);

        try {
          uploadTask.on(
            "state_changed",
            (snapshot) => {
              const progress =
                (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              console.log("Imagen ", index + 1, " Progreso:", progress, "%");

              switch (snapshot.state) {
                case "paused":
                  console.log("la Carga esta pausada");
                  break;
                case "running":
                  //console.log("la Carga se esta ejecutando");
                  break;
              }
            },
            (error: any) => {
              switch (error.code) {
                case "storage/unauthorized":
                  console.log(error + ": unauthorized");
                  break;
                case "storage/canceled":
                  console.log(error + ": canceled");
                  break;
                case "storage/unknown":
                  console.log(error + ": unknown");
                  break;
              }
            },
            () => {
              let archivo = getDownloadURL(uploadTask.snapshot.ref);

              const promesa = archivo.then((downloadURL: string) => {
                urlDescarga.push(downloadURL);
                AnadirImagenApi(downloadURL, nuevo.length);
              });
            }
          );
        } catch (error) {
          console.log(error + ": general");
        }
      }
    }

    async function AnadirImagenApi(downloadURL: string, tamano: number) {
      let imagen = {
        direccion: downloadURL,
      };
      try {
        if (indice.value > 0) {
          let url = store.urlBackendElegida + "api/Imagenes/recibirImagen";

          fetch(url, {
            method: "POST", // or 'PUT'
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(imagen),
          })
            .then((response) => response) //.json()
            .then((data) => {
              //console.log("Success:", data);
            })
            .catch((error) => {
              console.error("Error EN FETCH:", error);
            });
        }
      } catch (error) {
        console.log("Error general: ", error);
      }

      indice.value++;
      if (indice.value == tamano) {
        CrearProducto();
        indice.value = 0;
      }
    }

    function CrearProducto() {
      const Producto = {
        idProducto: 0,
        imagen: urlDescarga[0],
        titulo: editedItem.titulo,
        precio: editedItem.precio,
        color: editedItem.color,
        cantidad: editedItem.cantidad,
        descripcion: editedItem.descripcion,
        idEmpresa: props.usuarioSeleccionado?.idUsuario, //Revisar antes = 0
        idCategoria: ObtenerIdCategoria(),
        imagenes: urlDescarga,
      };

      //Quitar la primera imagen del array
      //this.urlDescarga.shift();
      let url = store.urlBackendElegida + "api/Producto";

      store.EnviarPeticion(url, "POST", Producto);
    }

    async function UsuarioAccedioCorrectamente() {
      //const auth = getAuth();

      onAuthStateChanged(store.ObtenerAutenticacion(), (user: any) => {
        if (user) {
          //Dejar entrar si esta autenticado solamente como administrador
          //Consultar a usuarioActual desde el backend para saber si es
          //administrador
          ObtenerUsuarioActual();
        } else {
          if (route.path !== "/Login") {
            router.replace("/Login");
          }
        }
      });
    }

    function ObtenerIdCategoria() {
      return categoria.value === "Tecnologia"
        ? "1"
        : categoria.value === "Belleza"
        ? "2"
        : categoria.value === "Farmacia"
        ? "3"
        : categoria.value === "Moda"
        ? "4"
        : categoria.value === "Cocina"
        ? "5"
        : "6";
    }

    async function AñadirTarea() {
      //Enlazar la url de cada imagen con el id del usuario que ah ingresado
      //Este enlace debe ser llamado mediante la api fetch
      //Necesitamos el id del usuario que esta logueado
      //El id del usuario se obtiene se obtiene a traves de la store de vue
      if (props.crear) {
        //Crear Producto
        SubirImagenes();
      } else {
        //Actualizar producto falta
        EditarItem();
      }
    }

    function EditarItem() {
      let idCategoria = ObtenerIdCategoria();
      editedItem.idCategoria = parseInt(idCategoria);

      let url = store.urlBackendElegida + "api/Producto";

      store.EnviarPeticion(url, "PUT", editedItem);
    }

    return {
      indice,
      indiceImagenActualProducto,
      imagenActual,
      labelProducto,
      direccionImagenPrincipal,
      mensaje,
      valor,
      dense,
      editedItem,
      denseOpts,
      formulario,
      route,
      router,
      store,
      opcionesCategoria,
      opcionesColor,
      promesa,
      imagenes,
      urlImagen,
      cantidad,
      categoria,

      //Retorno de metodos
      RetornarPrecioFormateado,
      ImagenAnterior,
      ImagenSiguiente,
      EliminarImagen,
      IniciarCarga,
      PintarImagenes,
      PintarImagen,
      ImagenCumpleRequisitos,
      ObtenerUsuarioActual,
      SubirImagenes,
      AnadirImagenApi,
      CrearProducto,
      UsuarioAccedioCorrectamente,
      ObtenerIdCategoria,
      AñadirTarea,
      EditarItem,
    };
  },
});
</script>

<style lang="scss">
.cargador {
  width: 100%;
}

.dropbox {
  outline: 2px dashed grey; /* the dash box */
  outline-offset: -10px;
  background: lightcyan;
  color: dimgray;
  padding: 10px 10px;
  min-height: 200px; /* minimum height */
  position: relative;
  cursor: pointer;
}

.input-file {
  opacity: 0; /* invisible but it's there! */
  width: 100%;
  height: 200px;
  position: absolute;
  cursor: pointer;
}

.dropbox:hover {
  background: lightblue; /* when mouse over to the drop zone, change color */
}

.dropbox p {
  font-size: 1.2em;
  text-align: center;
  padding: 50px 0;
}
</style>
