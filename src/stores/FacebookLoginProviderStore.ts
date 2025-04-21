import { defineStore } from "pinia";

import {
  Auth,
  getAuth,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  getAdditionalUserInfo,
  FacebookAuthProvider,
  setPersistence,
  browserLocalPersistence,
  signOut,
} from "firebase/auth";
import { FirebaseStore } from "./FirebaseStore";

import { useRoute, useRouter } from "vue-router";

import { ApiStore } from "src/stores/ApiStore";

export const FacebookLoginProviderStore = defineStore(
  "FacebookLoginProviderStore",
  {
    state: () => ({
      auth: getAuth(),
      providerFacebook: new FacebookAuthProvider(),
      firebaseStore: FirebaseStore(),
      route: useRoute(),
      router: useRouter(),
      apiStore: ApiStore(),
    }),

    actions: {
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

      iniciarAutenticacion() {
        this.auth = getAuth();
        this.auth.useDeviceLanguage();
        this.providerFacebook.setCustomParameters({
          display: "popup",
        });
      },

      async iniciarConVentanaEmergente(iniciarSesion: () => void) {
        setPersistence(this.auth, browserLocalPersistence)
          .then(() => {
            return signInWithPopup(this.auth, this.providerFacebook)
              .then(async (result) => {
                const credential = FacebookAuthProvider.credentialFromResult(
                  result
                );
                const token = credential?.accessToken;
                this.apiStore.ModificarToken(token);
                const user = result.user;

                //Iniciamos sesion en el servidor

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

                //Enviar el uid a firebase store y actualizarlo
                this.firebaseStore.ModificarUid(user.uid);
                const response = this.iniciarSesionServidor();
                const tokenRecibido = await response;
                iniciarSesion();
              })
              .catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                // The email of the user's account used.
                const email = error.customData.email;
                // The AuthCredential type that was used.
                const credential = FacebookAuthProvider.credentialFromError(
                  error
                );
                console.log("code" + errorCode);
                console.log("mensaje" + errorMessage);
                console.log("email" + email);
              });
          })
          .catch((error) => {
            // Handle Errors here.
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log("code2" + errorCode);
            console.log("mensaje2" + errorMessage);
          });
      },

      async iniciarSesionServidor(): Promise<string> {
        //Enviar el token de facebook a una ruta que requiera autorizacion
        //Obteniendo el token de facebook
        //let token = apiStore.ObtenerToken();
        let tokenFacebook = this.apiStore.ObtenerToken();

        let urlFacebook =
          this.apiStore.urlBackendElegida + "api/Authentication/FacebookSignIn";
        let token = await this.apiStore.EnviarPeticionRespuesta(
          urlFacebook,
          "POST",
          tokenFacebook
        );
        const TokenEnviado = await token.data.token; //Token sirve para autenticar el usuario
        this.apiStore.ModificarToken(TokenEnviado);
        return TokenEnviado;
      },

      recuperarInformacionUsuario() {
        getRedirectResult(this.auth)
          .then((result: any) => {
            // This gives you a Facebook Access Token. You can use it to access the Facebook API.
            const credential = FacebookAuthProvider.credentialFromResult(
              result
            );
            const token = credential?.accessToken;
            const user = result?.user;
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
            const credential = FacebookAuthProvider.credentialFromError(error);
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
