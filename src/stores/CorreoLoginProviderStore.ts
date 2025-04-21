import { defineStore } from "pinia";

import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  getAuth,
} from "firebase/auth";

import { FirebaseStore } from "./FirebaseStore";
import { ApiStore } from "./ApiStore";
//import ErrorHandler from "src/tools/Errors/ErrorHandler";

//import { DataUsuarioStore } from "./DataUsuarioStore";

export const CorreoLoginProviderStore: any = defineStore(
  "CorreoLoginProviderStore",
  {
    state: () => ({
      auth: getAuth(),
      firebaseStore: FirebaseStore(),
      apiStore: ApiStore(),
    }),
    actions: {
      //Enviar el usuario a DataUsuarioStore()
      /* ObtenerAutenticacion() {
        return this.auth as Auth;
      }, */

      RegistrarUsuario(
        correoElectronico: string,
        contraseñaCifrada: string
      ): void {
        createUserWithEmailAndPassword(
          this.auth,
          correoElectronico,
          contraseñaCifrada
        )
          .then((userCredential) => {
            // Signed in
            const user = userCredential.user;
            this.firebaseStore.ModificarUid(user.uid);
          })
          .catch((error: any) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log("Error creando un nuevo usuario");
            console.log(errorCode);
            console.log(errorMessage);
            // ..
          });
      },

      /* Conectarse(user: string, password: string, metodo: () => void) {
        //const idToken = await getIdToken(user);
        let mensaje;
        signInWithEmailAndPassword(this.auth, user, password)
          .then((userCredential: any) => {
            mensaje = 'Bienvenido'

            const userLoguin = userCredential.user;
            let uid = userLoguin.uid;
            this.firebaseStore.ModificarUid(uid);
            metodo();
          })
          .catch((error: any) => {
            switch (error.code) {
              case 'auth/invalid-email':
                mensaje = "Email invalido";
                break;
              case 'auth/user-not-fount':
                mensaje = "Este email no fue encontrado";
                break;
              case 'auth/wrong-password':
                mensaje = "Contraseña incorrecta";
                break;
              default:
                mensaje = 'Correo o Contraseña incorrecta';
                break;
            }
          });
      }, */

      Conectarse(user: string, password: string, iniciarSesion: () => void) {
        //const idToken = await getIdToken(user);
        let mensaje = "";
        try {
          const promesa = signInWithEmailAndPassword(this.auth, user, password);
          return promesa.then(
            (userCredential: any) => {
              mensaje = "Bienvenido sus credenciales son correctas";

              // El token del usuario se encuentra en la propiedad "idToken" del objeto "userCredential"
              let token = userCredential.user.accessToken;
              this.apiStore.ModificarToken(token);
              //console.log(token);

              const userLoguin = userCredential.user;
              this.firebaseStore.ModificarUid(userLoguin.uid);
              //this.iniciarSesionServidor(user, password);
              iniciarSesion();
              return mensaje;
            },
            (error: any) => {
              /* const errorHandler = new ErrorHandler(
                error instanceof Error
                  ? error.message
                  : "Error desconocido en CorreoLoginProviderStore"
              );
              errorHandler.logError(); */
              mensaje = "Correo o contraseña incorrectos verifique de nuevo";
              return mensaje;
            }
          );
        } catch (error) {
          const stackTrace = new Error().stack || "Stack trace no disponible";
          console.error("Error en:", stackTrace);
          mensaje = "Correo o contraseña incorrectos verifique de nuevo";
          return mensaje;
        }
      },

      /* async iniciarSesionServidor(user: string, password: string) {
        const LoginRequestDto = {
          email: user,
          password: password,
        };

        console.log({ LoginRequestDto });

        let urlFirebase =
          this.apiStore.urlBackendElegida + "api/Authentication/FirebaseSignIn";
        let nuevoToken = await this.apiStore.EnviarPeticionRespuesta(
          urlFirebase,
          "POST",
          LoginRequestDto
        );
        this.apiStore.ModificarToken(nuevoToken);
        console.log("token obtenido");
        console.log(nuevoToken);
      }, */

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
    },
    getters: {},
  }
);
