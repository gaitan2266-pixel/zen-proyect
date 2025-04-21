import { defineStore } from "pinia";

import { setPersistence, browserLocalPersistence } from "firebase/auth";

import {
  getAuth,
  Auth,
  signInWithPopup,
  signOut,
  getRedirectResult,
  getAdditionalUserInfo,
  GoogleAuthProvider,
} from "firebase/auth";

import { FirebaseStore } from "./FirebaseStore";
import { useRoute, useRouter } from "vue-router";

import { ApiStore } from "src/stores/ApiStore";

//Ya funciona
export const GoogleLoginProviderStore = defineStore(
  "GoogleLoginProviderStore",
  {
    state: () => ({
      auth: getAuth(),
      providerGoogle: new GoogleAuthProvider(),
      firebaseStore: FirebaseStore(),
      route: useRoute(),
      router: useRouter(),
      apiStore: ApiStore(),
    }),

    actions: {
      iniciarAutenticacion() {
        this.auth = getAuth();
        this.auth.useDeviceLanguage();
        this.providerGoogle.setCustomParameters({
          display: "popup",
        });
        this.providerGoogle.addScope("profile");
        this.providerGoogle.addScope(
          "https://www.googleapis.com/auth/contacts.readonly"
        );
        this.providerGoogle.setCustomParameters({ prompt: "select_account" });
      },

      ObtenerUsuarioActual() {
        return new Promise((resolve, reject) => {
          const unsubscribe = this.ObtenerAutenticacion().onAuthStateChanged(
            (user) => {
              unsubscribe();
              resolve(user);
            },
            () => {
              reject();
            }
          );
        });
      },

      ObtenerAutenticacion() {
        return this.auth as Auth;
      },

      iniciarConVentanaEmergente(iniciarSesion: () => void) {
        setPersistence(this.auth, browserLocalPersistence)
          .then(() => {
            return signInWithPopup(this.auth, this.providerGoogle)
              .then(async (result) => {
                const credential = GoogleAuthProvider.credentialFromResult(
                  result
                );
                const user = result.user;

                if (user.metadata.creationTime === null) {
                  // El usuario está iniciando sesión por primera vez
                  // Guarda la información del usuario en la base de datos
                  let nombre = user.displayName;
                  let email = user.email;
                  let urlImagen = user.photoURL;

                  //registrar usuario
                  this.registroUsuario(email);
                } else {
                  // El usuario ya ha iniciado sesión anteriormente
                }

                const token = credential?.accessToken;
                this.apiStore.ModificarToken(token);

                //Enviar el uid a firebase store y actualizarlo
                this.firebaseStore.ModificarUid(user.uid);
                const response = this.iniciarSesionServidor();
                const tokenRecibido = await response;
                iniciarSesion();
              })
              .catch((error) => {
                console.log("Fallo el login");
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                // The email of the user's account used.
                const email = error.customData.email;
                // The AuthCredential type that was used.
                //const credential = providerGoogle.credentialFromError(error);

                // ...
              });
          })
          .catch((error) => {
            // Handle Errors here.
            const errorCode = error.code;
            const errorMessage = error.message;
          });
      },

      async iniciarSesionServidor(): Promise<string> {
        //Enviar el token de facebook a una ruta que requiera autorizacion
        //Obteniendo el token de facebook
        //let token = apiStore.ObtenerToken();
        //Enviamos el token por medio del body
        //Enviar el token cuando este listo
        let token = this.apiStore.ObtenerToken();

        let urlGoogle =
          this.apiStore.urlBackendElegida + "api/Authentication/GoogleSignIn";
        let nuevoToken = await this.apiStore.EnviarPeticionRespuesta(
          urlGoogle,
          "POST",
          token
        );
        let tokenEnviado = nuevoToken.data.token;
        this.apiStore.ModificarToken(tokenEnviado);
        return nuevoToken.data.token;
      },

      //Recuperar informacion del usuario en caso de
      recuperarInformacionUsuario() {
        getRedirectResult(this.auth)
          .then((result: any) => {
            // This gives you a Facebook Access Token. You can use it to access the Facebook API.
            /* const credential = providerGoogle.credentialFromResult(
              result
            ); */
            //const token = credential?.accessToken;

            const user = result.user;
            let infoAdicional = getAdditionalUserInfo(result);
            // IdP data available using getAdditionalUserInfo(result)
            // ...
          })
          .catch((error) => {
            // Handle Errors here.
            const errorCode = error.code;
            const errorMessage = error.message;
            // The email of the user's account used.
            const email = error.customData.email;
            // AuthCredential type that was used.
            //const credential = providerGoogle.credentialFromError(error);
            // ...
          });
      },

      registroUsuario(email: string | null) {
        let respuesta;

        let url =
          this.apiStore.urlBackendElegida + "api/Usuario/GuardarUsuario";

        const usuario = {
          idUsuario: 0,
          usuario: email,
          contraseña: "",
          celular: 0,
          idRol: 1, //1: Cliente
        };

        this.apiStore.EnviarPeticion(url, "POST", usuario);
      },

      CerrarSesion(): void {
        const auth = getAuth();
        signOut(auth)
          .then(() => {
            if (this.route.path !== "/Login") {
              this.router.replace({ path: "/Login" });
            }
          })
          .catch((error: Object) => {
            console.log("Error cerrando sesion");
            console.log(error);
          });
      },
    },
    getters: {
      /* ObtenerAutenticacion: (state) => state.auth as Auth */
      /* ObtenerProovedor: (state) => state.provider,
      ObtenerRolUsuario: (state) => state.rol, */
    },
  }
);
