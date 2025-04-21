<!-- fontawesomeicons -->
<!-- crear un nuevo boton para cambiar los colores de la vista -->
<!-- :src="urlImageGoogle"
        style="height: 40px; width: 40px" -->
<!-- Recordarme y olvide mi contraseña -->

<template>
  <div class="row" style="background-color: #283593">
    <div class="col-xl-4 col-lg-4 col-md-4 col-sm-4 col-xs-12"></div>
    <div class="col-xl-4 col-lg-4 col-md-4 col-sm-4 col-xs-12">
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <q-card class="q-pa-md entrar">
        <div class="text-right">

          <q-btn no-caps dense class="q-pa-xs" color="botones" icon="account_circle" />
        </div>

        <div class="row">&nbsp;&nbsp;&nbsp;</div>
        <div class="row">&nbsp;&nbsp;&nbsp;</div>
        <div class="q-pa-md text-center text-white text-h6">
          Bienvenido<br />
        </div>
        <div class="row">&nbsp;&nbsp;&nbsp;</div>
        <div class="row">
          <div class="col-xl-2 col-lg-2 col-md-2 col-sm-0 col-xs-0"></div>
          <div class="col-xl-8 col-lg-8 col-md-8 col-sm-12 col-xs-12">
            <q-input class="q-pa-xs" color="white" rounded outlined :rules="[val => !!val || 'Este campo es requerido']"
              v-model="user" label="Usuario" clearable dense type="email" />
          </div>
          <div class="col-xl-2 col-lg-2 col-md-2 col-sm-0 col-xs-0"></div>
        </div>

        <div class="row">&nbsp;&nbsp;&nbsp;</div>
        <div class="row">
          <div class="col-xl-2 col-lg-2 col-md-2 col-sm-0 col-xs-0"></div>
          <div
            class="col-xl-8 col-lg-8 col-md-8 col-sm-12 col-xs-12 justify-center items-center content-center text-center">
            <q-input :rules="[val => !!val || 'Este campo es requerido']"
              class="q-pa-xs justify-center items-center content-center text-center" color="white" rounded outlined
              v-model="pass" label="Contraseña" :type="ispassword ? 'password' : 'text'" clearable dense>
              <template v-slot:append>
                <q-icon :name="ispassword ? 'visibility_off' : 'visibility'" class="cursor-pointer"
                  @click="ispassword = !ispassword" />
              </template>
            </q-input>
          </div>
          <div class="col-xl-2 col-lg-2 col-md-2 col-sm-0 col-xs-0"></div>
        </div>

        <div class="row">&nbsp;&nbsp;&nbsp;</div>


        <div class="row">
          <div class="col-xl-2 col-lg-2 col-md-2 col-sm-0 col-xs-0"></div>

          <div class="col-xl-8 col-lg-8 col-md-8 col-sm-12 col-xs-12">
            <div class="row">
              <div class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 text-blue text-left">
                <q-item-section>
                  <q-item-label>Recordarme</q-item-label>
                  <q-checkbox dense v-model="recordar" val="teal" color="teal" />
                </q-item-section>
              </div>
              <div class="col-xl-6 col-lg-6 col-md-6 col-sm-12 col-xs-12 text-right">
                <q-btn no-caps dense class="q-pa-xs" color="botones" label="Olvide mi contraseña" icon="lock_open" />
              </div>
            </div>
          </div>

          <div class="col-xl-2 col-lg-2 col-md-2 col-sm-0 col-xs-0"></div>
        </div>

        <div class="row">&nbsp;&nbsp;&nbsp;</div>

        <div class="row">
          <div class="col-xl-2 col-lg-2 col-md-2 col-sm-0 col-xs-0"></div>

          <div class="col-xl-8 col-lg-8 col-md-8 col-sm-12 col-xs-12">
            <div class="row">
              <div class="row">&nbsp;&nbsp;&nbsp;</div>
              <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
                <div class="column">

                  <!-- Mostrar notificaciones -->
                  <q-btn dense no-caps class="text-center q-pa-xs" color="Primary" label="Entrar con facebook"
                    @click="IngresarConFacebook()" icon="thumb_up_alt" />
                  <div class="row">&nbsp;&nbsp;&nbsp;</div>
                </div>
                <div class="column">
                  <q-btn dense no-caps class="text-center q-pa-xs" color="Primary" label="Entrar con Google"
                    @click="IngresarConGoogle()" icon="toggle_on" />
                  <div class="row">&nbsp;&nbsp;&nbsp;</div>
                </div>
                <div class="column">
                  <q-btn dense no-caps class="text-center q-pa-xs" color="info" label="Entrar"
                    @click="IngresarConCorreo()" icon="login" />
                </div>
              </div>

              <div class="row">&nbsp;&nbsp;&nbsp;</div>

              <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-xs-12">
                <div class="column">
                  <q-btn dense no-caps class="text-center q-pa-xs" color="info" label="Registrarme"
                    @click="(modalRegistro = true), (pass = '')" icon="people_alt" />
                  <q-dialog v-model="modalRegistro">
                    <q-card class="entrar">
                      <div class="text-right">
                        <q-btn no-caps dense class="q-pa-xs" color="botones" @click="modalRegistro = false" label="X"
                          size="sm" />
                      </div>

                      <div class="q-pa-md text-center text-white text-h6">
                        Registro <br />
                      </div>
                      <q-input class="q-pa-md text-white" v-model="editedItem.correoElectronico"
                        label="Digite su correo electronico" color="white" rounded outlined clearable dense>
                      </q-input>
                      <q-input class="q-pa-md justify-center items-center content-center text-center text-white"
                        color="white" rounded outlined v-model="pass" label="Digite su contraseña"
                        :type="ispassword ? 'password' : 'text'" clearable dense>

                        <template v-slot:append>
                          <q-icon :name="ispassword ? 'visibility_off' : 'visibility'" class="cursor-pointer"
                            @click="ispassword = !ispassword" />
                        </template>
                      </q-input>

                      <q-input class="q-pa-md text-white" v-model="editedItem.telefono"
                        label="Digite su numero de telefono" color="white" type="number" rounded outlined dense>
                      </q-input>

                      <div class="row"></div>
                      <div class="row"></div>
                      <div class="column q-pa-md text-center text-black text-h6">
                        <q-btn dense no-caps class="text-center q-pa-xs" color="info" label="Registrarme"
                          @click="Registro()" icon="people_alt" />
                        {{
                          !online
                            ? 'You are Offline...'
                            : showBackOnline
                              ? 'Back Online...'
                              : message
                        }}
                      </div>
                    </q-card>
                  </q-dialog>
                </div>
              </div>
            </div>
          </div>

          <div class="col-xl-2 col-lg-2 col-md-2 col-sm-0 col-xs-0"></div>
        </div>

        <div class="row">&nbsp;&nbsp;&nbsp;</div>
        <div class="row">&nbsp;&nbsp;&nbsp;</div>
      </q-card>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
      <div class="row">&nbsp;&nbsp;&nbsp;</div>
    </div>
    <div class="col-xl-4 col-lg-4 col-md-4 col-sm-4 col-xs-12"></div>
  </div>
</template>

<script lang="ts">
/* import {
  setPersistence,
  inMemoryPersistence,
  signInWithRedirect,
  browserSessionPersistence,
} from "firebase/auth"; */

//import { getAuth, onAuthStateChanged } from "firebase/auth";



import { useRoute } from "vue-router";
import { useRouter } from "vue-router";
import { ApiStore } from "src/stores/ApiStore";
import { FirebaseStore } from "src/stores/FirebaseStore";
import { defineComponent, reactive, ref, onBeforeMount, onMounted } from "vue";
import { GoogleLoginProviderStore } from "src/stores/GoogleLoginProviderStore";
import { CorreoLoginProviderStore } from "src/stores/CorreoLoginProviderStore";
import { FacebookLoginProviderStore } from "src/stores/FacebookLoginProviderStore";

import { useQuasar, Quasar, Platform } from 'quasar'
import UserDataFacebook from "src/clases/UserDataFacebook";
import ServicioFacebookAuth from "src/servicios/ServicioFacebookAuth";
import { watch } from 'vue';
import { signOut } from "firebase/auth";
//import ErrorHandler from "src/tools/Errors/ErrorHandler";
import { error } from "console";


export default defineComponent({
  name: "Login",
  created() { },
  setup(props) {


    onBeforeMount(() => {
      storeFacebook.iniciarAutenticacion();
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
    });

    onMounted(() => {
      window.addEventListener('online', updateOnlineStatus)
      window.addEventListener('offline', updateOnlineStatus)
    })

    //Definicion de variables reactivas primitivas
    //Numeros
    //String
    const user = ref("");
    const pass = ref("");
    const recordar = ref("true");
    const contraseñaCifrada = ref("");
    const urlImageGoogle = ref(
      "https://cdn-icons-png.flaticon.com/512/270/270014.png"
    );

    //Boolean
    const modalRegistro = ref(false);
    const ispassword = ref(true);

    const message = ref("Welcome to Vue!");
    const online = ref(navigator.onLine);
    const showBackOnline = ref(false);


    watch(online, (v) => {
      if (v) {
        showBackOnline.value = true
        setTimeout(() => {
          showBackOnline.value = false
        }, 1000)
      }
    })

    /* watch(showBackOnline, (newValue, oldValue) => {
      if (v) {
        showBackOnline.value = true
        setTimeout(() => {
          showBackOnline.value = false
        }, 1000)
      }
    }); */

    //Definicion de variables reactivas no primitivas
    //Arreglos
    //Objetos
    const tienda = reactive({});
    const route = useRoute();
    const router = useRouter();
    const firebaseStore = FirebaseStore();


    const $q = useQuasar();
    //const dataUsuarioStore = DataUsuarioStore();
    const apiStore = ApiStore();
    const storeFacebook = FacebookLoginProviderStore();
    const storeGoogle = GoogleLoginProviderStore();
    const storeCorreo = CorreoLoginProviderStore();
    const editedItem = reactive({
      correoElectronico: "",
      contraseña: "",
      telefono: "",
    });

    //Definicion de metodos
    //const tasks: Array<ProductoClase> = reactive([]);
    const servicioFacebook = new ServicioFacebookAuth();

    function validarCorreoElectronico() {
      let correo = "stiwar@gmail.com";
      let patron = "^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$";
    }

    async function IngresarConFacebook() {
      firebaseStore.ModificarProovedorActual(3);
      storeFacebook.iniciarAutenticacion();
      storeFacebook.iniciarConVentanaEmergente(InicioSesionRol);
    }

    function updateOnlineStatus(e: any) {
      const { type } = e
      online.value = type === 'online'
      if (online.value) {
        mostrarNotificacion("Ya tienes conexion a internet", 200, 'mail');
      } else {
        mostrarNotificacion("Upsss no tienes conexion a internet", 200, 'mail');
      }
    }


    function IngresarConGoogle() {
      firebaseStore.ModificarProovedorActual(2);
      storeGoogle.iniciarAutenticacion();
      storeGoogle.iniciarConVentanaEmergente(InicioSesionRol);
    }

    async function IngresarConCorreo() {
      const promesa = apiStore.obtenerStatusServidor();
      let mensaje = await promesa;
      const servidorOnline: boolean = mensaje === "Online";


      if (servidorOnline) {
        firebaseStore.ModificarProovedorActual(1);//Proveedor actual: correo
        let contrasenaCifrada: string = await ObtenerContrasenaCifrada(pass.value);

        const promesa = storeCorreo.Conectarse(user.value, contrasenaCifrada, InicioSesionRol);
        let mensaje = await promesa;
        mostrarNotificacion(mensaje, 200, 'mail');
      } else {
        mostrarNotificacion("Error 500 el servidor esta en mantenimiento linea 335", 200, 'mail');
      }
    }

    function mostrarNotificacion(mensaje: string, duracion: number, icono: string) {
      setTimeout(() => {
        $q.notify({
          progress: true,
          message: mensaje,
          icon: icono,
          color: 'white',
          textColor: 'primary'
        });
      }, duracion);
    }

    async function ObtenerContrasenaCifrada(pass: string) {
      //Obtener contraseña cifrada 
      //let url = "https://localhost:44370/api/Cliente/obtenerContraseña";
      let url = apiStore.urlBackendElegida + "api/Cliente/ObtenerContrasena";

      const contraseñaCifrada = await apiStore.EnviarPeticionRespuestaSinJson(url, "POST", pass);

      //let contrasena = await contraseñaCifrada.json();
      let contrasena = await contraseñaCifrada;
      return contrasena.m_StringValue;
    }



    /**
     * ? if the response is 1 then it is a employee
     * * else if it is 2 is a company
     * * else if it is 3 then it is a admin
     * ? else if it is 4 then it is a client */
    async function InicioSesionRol() {
      let uid = firebaseStore.uid;
      let url = apiStore.urlBackendElegida + "api/Usuario/ObtenerRol";
      //console.log("url: " + url, "uid: " + uid);
      let rol = await apiStore.EnviarPeticionRespuesta(url, "POST", uid);

      if (apiStore.ObtenerCodigoRespuesta() == 200) {
        let rolNum = asignarNumeroRol(rol.nombre);
        firebaseStore.ModificarRol(rol.nombre);

        user.value = "";
        pass.value = "";

        //const direccionPagina = route.path;
        switch (rol.nombre) {
          case "Empleado":
            if (route.path !== "/") {
              router.replace({ path: "/" }).catch(() => { });
            }
            break;
          case "Empresa":
            if (route.path !== "/Publicaciones") {
              router.replace({ path: "/Publicaciones" }).catch(() => { });
            }
            break;
          case "Administrador":
            if (route.path !== "/Principal") {
              //router.replace({ path: "/Principal" }).catch(() => { });
              router.replace({ path: "/Principal" }).catch((error) => {
                console.error("Error al reemplazar la ruta:", error);
              });
            }
            break;
          case "Cliente":
            router.replace({ path: "/Index" }).catch(() => { });
            break;
          default:
            break;
        }
      }
    }







    function asignarNumeroRol(rol: string): number {
      // Mapeo de roles a números
      const roles: Record<string, number> = {
        "Empleado": 1,
        "Empresa": 2,
        "Administrador": 3,
        "Cliente": 4
      };

      // Devolver el número correspondiente o un mensaje de error si el rol no existe
      return roles[rol.toLowerCase()] ?? "Rol no válido";
    }


    async function Registro() {
      //cerrar el modal
      modalRegistro.value = false;
      let respuesta;

      let url = apiStore.urlBackendElegida + "api/Usuario/GuardarUsuario";

      const usuario = {
        idUsuario: 0,
        usuario: editedItem.correoElectronico,
        contraseña: pass.value,
        celular: editedItem.telefono,
        idRol: 1,
      };

      apiStore.EnviarPeticion(url, "POST", usuario);

      let contraseñaCifrada = await ObtenerContrasenaCifrada(pass.value);

      storeCorreo.RegistrarUsuario(editedItem.correoElectronico, contraseñaCifrada);
    }

    return {
      user,
      pass,
      recordar,
      contraseñaCifrada,
      urlImageGoogle,
      modalRegistro,
      ispassword,
      tienda,
      //firebaseStore,
      route,
      router,
      editedItem,

      //Metodos
      IngresarConCorreo,
      ObtenerContrasenaCifrada,
      InicioSesionRol,
      Registro,
      IngresarConFacebook,
      IngresarConGoogle,

      online,
      showBackOnline,
      message,
    };
  },
});
</script>

<style scoped>
.entrar {
  background: #3f51b5;
  box-shadow: 0px 0px 30px rgb(0, 0, 0);
}
</style>
