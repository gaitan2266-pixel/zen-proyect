<template>
  <div class="row">
    <div class="col-xl-1 col-lg-1 col-md-1 col-sm-1 col-xs-0"></div>
    <div class="col-xl-10 col-lg-10 col-md-10 col-sm-10 col-xs-12">
      <div class="row">
        <q-card rounded class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pa-md">
          <div class="text-h5 text-bold text-strong text-center q-pa-md">
            Publicacion de un Nuevo Producto
          </div>

          <q-separator />

          <q-input class="q-pa-md" v-model="editedItem.titulo" label="Añade un Titulo" color="blue" />

          <q-separator />

          <q-field color="blue" class="q-pa-md" rounded outlined stack-label>
          </q-field>

          <q-editor toolbar-rounded color="blue" class="q-pa-md" v-model="editedItem.descripcion"
            label="Añade una descripcion" />

          <q-separator />

          <q-input class="q-pa-md" v-model="editedItem.precio" label="Digite el Precio" color="blue" />

          <q-separator />

          <q-input class="q-pa-md" v-model="editedItem.cantidad" label="Digite la cantidad" color="blue" />

          <q-separator />

          <q-select class="q-pa-md" filled v-model="editedItem.color" :options="opcionesColor"
            label="Seleccione el Color: " stack-label :dense="dense" :options-dense="denseOpts" color="blue" />

          <q-separator />

          <q-select class="q-pa-md" filled v-model="editedItem.categoria" :options="opcionesCategoria"
            label="Seleccione la Categoria: " stack-label :dense="dense" :options-dense="denseOpts" color="blue" />

          <q-separator />

          <form enctype="multipart/form-data" novalidate v-if="formulario">
            <div class="dropbox">
              <input type="file" multiple accept="image/*" class="input-file" @change="IniciarCarga($event)" />
              <p>
                {{ mensaje }}
              </p>
            </div>
          </form>

          <q-separator />

          <q-card bordered>
            <q-card-section>
              <div class="row items-star q-pa-md">
                <q-card bordered v-for="(task, index) in urlImagen" :key="index"
                  class="col-xl-2 col-lg-2 col-md-4 col-sm-6 col-xs-12 q-pa-md">
                  <q-img :src="task.direccion">
                    <q-btn class="glossy" dark rounded color="blue-7" label="x" size="xs"
                      @click="EliminarImagen(index)" />
                  </q-img>
                </q-card>
              </div>
            </q-card-section>
          </q-card>

          <q-btn @click="AñadirTarea()" class="glossy" dark rounded color="blue-7" label="Guardar" />

          <q-separator />

          <q-separator />
        </q-card>
      </div>
    </div>
    <div class="col-xl-1 col-lg-1 col-md-1 col-sm-1 col-xs-0"></div>
  </div>
</template>

<script lang="ts">

import Usuario from "src/clases/Usuario";
import ImagenClase from "src/clases/Imagen";
import ProductoClase from "src/clases/Producto";
import { useRoute, useRouter } from "vue-router";
import { onAuthStateChanged } from "firebase/auth";
import { FirebaseStore } from "src/stores/FirebaseStore";

import {
  getStorage,
  ref as refFirebase,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";

import { defineComponent, ref, reactive, onBeforeMount, onMounted } from "vue";
import { ApiStore } from "src/stores/ApiStore";
import { api } from "src/boot/axios";

export default defineComponent({
  name: "NewProduct",
  created() { },
  setup(props) {
    onBeforeMount(() => {
      UsuarioAccedioCorrectamente();
    });

    //Definicion de variables reactivas
    const indice = ref(0);

    const mensaje = ref(
      "Arrastra tus archivos aqui para comenzar o haga clic para navegar las imagenes deben ser mayores a 60 Kilobytes y menores a 3 Mbs"
    );
    const categoria = ref("");

    const valor = ref(false);
    const dense = ref(false);
    const denseOpts = ref(false);
    const formulario = ref(true);

    const files: Array<File> = reactive([]);
    const promesa = reactive({});
    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    const apiStore = ApiStore();
    const editedItem = reactive({
      titulo: "",
      descripcion: "",
      precio: "",
      cantidad: "",
      color: "",
      categoria: "Tecnologia",
    });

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
    const urlImagen: Array<ImagenClase> = reactive([]);
    const urlDescarga: Array<string> = reactive([]);
    const imagenes = reactive([]);
    const opcionesCategoria = reactive([
      "Tecnologia",
      "Belleza",
      "Farmacia",
      "Moda",
      "Cocina",
      "Deporte",
    ]);

    //Definicion de metodos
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
      let url = apiStore.urlBackendElegida + "api/Usuario/ObtenerUsuarioActual";

      let usuarioActual = await apiStore.EnviarPeticionRespuesta(url, "GET", null);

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
          let url = apiStore.urlBackendElegida + "api/Imagenes/recibirImagen";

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

    function CrearProducto() {
      const Producto = {
        idProducto: 0,
        imagen: urlDescarga[0],
        titulo: editedItem.titulo,
        precio: editedItem.precio,
        color: editedItem.color,
        cantidad: editedItem.cantidad,
        descripcion: editedItem.descripcion,
        idEmpresa: 0, //Revisar antes = 0
        idCategoria: ObtenerIdCategoria(),
        imagenes: urlDescarga,
      };

      //Quitar la primera imagen del array
      //this.urlDescarga.shift();
      let url = apiStore.urlBackendElegida + "api/Producto";

      apiStore.EnviarPeticion(url, "POST", Producto);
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

    async function AñadirTarea() {
      SubirImagenes();
    };

    return {
      indice,
      mensaje,
      valor,
      dense,
      denseOpts,
      formulario,
      files,
      promesa,
      editedItem,
      opcionesColor,
      urlImagen,
      urlDescarga,
      imagenes,
      opcionesCategoria,

      //Retorno de metodos
      EliminarImagen,
      IniciarCarga,
      PintarImagen,
      PintarImagenes,
      ImagenCumpleRequisitos,
      ObtenerUsuarioActual,
      SubirImagenes,
      AnadirImagenApi,
      ObtenerIdCategoria,
      CrearProducto,
      UsuarioAccedioCorrectamente,
      AñadirTarea
    };
  },
});
</script>

<!-- <script>
import { onAuthStateChanged } from "firebase/auth";

import { defineComponent } from 'vue'

import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";

export default {
  name: "ComponenteProducto",
  data() {
    return {
      valor: false,
      files: [{}],
      promesa: {},
      urlImagen: [],
      urlDescarga: [],
      imagenes: [],
      editedItem: {
        titulo: "",
        descripcion: "",
        precio: "",
        cantidad: "",
        color: "",
        categoria: "Tecnologia",
      },
      opcionesColor: [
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
      ],
      opcionesCategoria: [
        "Tecnologia",
        "Belleza",
        "Farmacia",
        "Moda",
        "Cocina",
        "Deporte",
      ],
      dense: false,
      denseOpts: false,
      formulario: true,
      indice: 0,
      mensaje:
        "Arrastra tus archivos aqui para comenzar o haga clic para navegar las imagenes deben ser mayores a 60 Kilobytes y menores a 3 Mbs",
    };
  },
  mounted() {
    //this.IniciarFirebase();
  },

  created() {
    this.UsuarioAccedioCorrectamente();
  },

  methods: {
    EliminarImagen(index) {
      this.urlImagen.splice(index, 1);
    },

    IniciarCarga(evento) {
      this.files = evento.target.files;
      this.PintarImagenes();
    },

    PintarImagenes() {
      for (let index = 0; index < this.files.length; index++) {
        if (this.ImagenCumpleRequisitos(index)) {
          const reader = new FileReader();
          reader.readAsDataURL(this.files[index]);
          reader.onload = (e) => {
            this.urlImagen.push(e.target.result);
          };
        }
      }
    },

    PintarImagen(index) {
      if (this.ImagenCumpleRequisitos(index)) {
        const reader = new FileReader();
        reader.readAsDataURL(this.files[index]);
        reader.onload = (e) => {
          this.urlImagen.push(e.target.result);
        };
      }
    },

    //Este metodo es para saber si una imagen es valida
    //la imagen debe tener una anchura de 1200px y una altura de 600px
    //Su peso debe ser mayor a 60kb y menor a 2mbs
    ImagenCumpleRequisitos(index) {
      let imagen = this.files[index];
      let valido = false;
      let tamanoMaximo = 3100000; //3 mbs
      let tamanoMinimo = 60000; //60 kb
      if (imagen.type === "image/png") {
        if (imagen.size >= tamanoMinimo && imagen.size <= tamanoMaximo) {
          valido = true;
        }
      }
      return valido;
    },

    async ObtenerUsuarioActual() {
      let url =
        this.$store.state.urlBackendElegida +
        "api/Usuario/ObtenerUsuarioActual";

      let usuarioActual = await this.EnviarPeticionRespuesta(url, "GET");

      if (usuarioActual.idRol !== 2) {
        if (this.$route.path !== "/Login") {
          this.$router.replace("/Login");
        }
      }
      return usuarioActual;
    },

    async SubirImagenes() {
      const storage = getStorage();

      let nuevo = [];

      for (let index = 0; index < this.files.length; index++) {
        if (this.ImagenCumpleRequisitos(index)) {
          nuevo.push(this.files[index]);
        }
      }

      console.log(nuevo.length, " imagenes pasaron los requisitos de peso");

      let usuarioActual = await this.ObtenerUsuarioActual();
      let idUsuario = usuarioActual.idUsuario;

      let direccionNube = "images/" + idUsuario + "/";
      let indice = 1;

      for (let index = 0; index < nuevo.length; index++) {
        /** @type {any} */
        const metadata = {
          contentType: nuevo.type,
        };

        //this.files[index].name = "Imagen" + (indice+1) + ".png";
        const storageRef = ref(storage, direccionNube + this.files[index].name);
        const uploadTask = uploadBytesResumable(
          storageRef,
          nuevo[index],
          metadata
        );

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
            (error) => {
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

              const promesa = archivo.then((downloadURL) => {
                this.urlDescarga.push(downloadURL);
                this.AnadirImagenApi(downloadURL, nuevo.length);
              });
            }
          );
        } catch (error) {
          console.log(error + ": general");
        }
      }
    },

    async AnadirImagenApi(downloadURL, tamano) {
      console.log("Añadiendo imagen a la api");
      let imagen = {
        direccion: downloadURL,
      };
      try {
        if (this.indice > 0) {
          let url =
            this.$store.state.urlBackendElegida + "api/prueba/recibirImagen";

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
      this.indice++;
      if (this.indice == tamano) {
        this.CrearProducto();
        this.indice = 0;
      }
    },

    ObtenerIdCategoria() {
      return this.editedItem.categoria === "Tecnologia"
        ? "1"
        : this.editedItem.categoria === "Belleza"
        ? "2"
        : this.editedItem.categoria === "Farmacia"
        ? "3"
        : this.editedItem.categoria === "Moda"
        ? "4"
        : this.editedItem.categoria === "Cocina"
        ? "5"
        : "6";
    },

    CrearProducto() {
      const Producto = {
        idProducto: 0,
        imagen: this.urlDescarga[0],
        titulo: this.editedItem.titulo,
        precio: this.editedItem.precio,
        color: this.editedItem.color,
        cantidad: this.editedItem.cantidad,
        descripcion: this.editedItem.descripcion,
        idEmpresa: 0,
        idCategoria: this.ObtenerIdCategoria(),
        imagenes: this.urlDescarga,
      };

      //Quitar la primera imagen del array
      //this.urlDescarga.shift();

      let url =
        this.$store.state.urlBackendElegida + "api/prueba/CreateProducto";

      fetch(url, {
        method: "POST", // or 'PUT'
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Producto),
      })
        .then((response) => response) //.json()
        .then((data) => {
          //console.log("Success:", data);
        })
        .catch((error) => {
          console.error("Error EN FETCH:", error);
        });
    },

    async UsuarioAccedioCorrectamente() {
      //const auth = getAuth();

      onAuthStateChanged(this.$store.state.auth, (user) => {
        if (user) {
          //Dejar entrar si esta autenticado solamente como administrador
          //Consultar a usuarioActual desde el backend para saber si es
          //administrador
          this.ObtenerUsuarioActual();
        } else {
          if (this.$route.path !== "/Login") {
            this.$router.replace("/Login");
          }
        }
      });
    },

     async EnviarPeticionRespuesta(url, method, body) {
      let opcion = body === "" ? false : true;
      let informacion;
      if (opcion) {
        informacion = await fetch(url, {
          method: method,
          body: JSON.stringify(body),
          headers: {
            "Content-Type": "application/json",
          },
        });
      } else {
        informacion = await fetch(url, {
          method: method,
          headers: {
            "Content-Type": "application/json",
          },
        });
      }
      const data = await informacion.json();
      return data;
    },

    /* IniciarFirebase() {
      const firebaseConfig = {
        apiKey: "AIzaSyCzVaDxudQnk2wzAe4m8pF5BtdgGKVsxso",
        authDomain: "buy-online-7b548.firebaseapp.com",
        projectId: "buy-online-7b548",
        storageBucket: "buy-online-7b548.appspot.com",
        messagingSenderId: "472565836098",
        appId: "1:472565836098:web:b1ef86075a6ded313a80db",
        measurementId: "G-M27HCV275E",
      };
      const app = initializeApp(firebaseConfig);
    }, */

    async AñadirTarea() {
      this.SubirImagenes();
      //Enlazar la url de cada imagen con el id del usuario que ah ingresado
      //Este enlace debe ser llamado mediante la api fetch
      //Necesitamos el id del usuario que esta logueado
      //El id del usuario se obtiene se obtiene a traves de la store de vue
    },
  },
};
</script> -->

<style lang="scss">
.cargador {
  width: 100%;
}

.dropbox {
  outline: 2px dashed grey;
  /* the dash box */
  outline-offset: -10px;
  background: lightcyan;
  color: dimgray;
  padding: 10px 10px;
  min-height: 200px;
  /* minimum height */
  position: relative;
  cursor: pointer;
}

.input-file {
  opacity: 0;
  /* invisible but it's there! */
  width: 100%;
  height: 200px;
  position: absolute;
  cursor: pointer;
}

.dropbox:hover {
  background: lightblue;
  /* when mouse over to the drop zone, change color */
}

.dropbox p {
  font-size: 1.2em;
  text-align: center;
  padding: 50px 0;
}
</style>
