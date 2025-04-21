/* import { createApp } from "vue"

import App from "App.vue"

const app = createApp({}); */

//const app = createApp({});

/* import { createApp } from "vue";

import App from "/src/App.vue";

const app = createApp(App);

app
  .use(VueGoogleMaps, {
    load: {
      key: "AIzaSyDOkQgual5AJX84AEc8MCRswrECH2seYTI",
    },
  })
  .mount("#app"); */

/* createApp(app)
  .use(VueGoogleMaps, {
    load: {
      key: "AIzaSyDOkQgual5AJX84AEc8MCRswrECH2seYTI"
    }
  })
  .mount("#app"); */
/*import {
  setPersistence,
  inMemoryPersistence,
  GoogleAuthProvider,
  signInWithRedirect,
  signOut,
} from "firebase/auth"; */

import { defineStore } from "pinia";
import { signOut } from "firebase/auth";
import _, { map, object } from "underscore";
import { initializeApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import { useRoute, useRouter } from "vue-router";
import { ApiStore } from "./ApiStore";
//import VueGoogleMaps from "@fawmi/vue-google-maps";

export const FirebaseStore = defineStore("store", {
  state: () => ({
    app: {},
    auth: {},
    uid: "",
    rol: "",
    usuario: {},
    conectado: false,
    maximizarVentanaProducto: false,
    proveedorActual: 0, //Correo: 1, google: 2, facebook: 3, 0 ninguno
    route: useRoute(),
    router: useRouter(),
    apiStore: ApiStore(),
    apiKeyGoogleMaps: "AIzaSyCOe6XiKYkPA1q3u4v_SVZy5Pw9yIXOnVQ",
    apiKeyGoogleMaps2: "AIzaSyDOkQgual5AJX84AEc8MCRswrECH2seYTI",
  }),

  actions: {
    IniciarFirebase() {
      if (_.isEmpty(this.ObtenerAutenticacion())) {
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
        this.app = app;
        this.auth = getAuth();
      }
    },

    ObtenerUid() {
      return this.uid;
    },

    /* DirigirRutaOffline(){
      this.router.beforeEach(function offlineCatcher(to, from, next){
        const isOnline = navigator?.onLine ?? true

        if(isOnline){
          next()
        }else{
          dispatchEvent('app/setupOfflineMode');
        }
      })
    }, */

    ObtenerUsuarioActual() {
      return new Promise((resolve, reject) => {
        const unsubscribe = this.ObtenerAutenticacion().onAuthStateChanged(
          (user: any) => {
            unsubscribe();
            resolve(user);
          },
          () => {
            reject();
          }
        );
      });
    },

    CerrarSesionSinRuta(): void {
      //let accedio = await this.UsuarioAccedioCorrectamente();
      signOut(this.ObtenerAutenticacion())
        .then(() => {
          this.uid = "";
          this.rol = "";
          this.apiStore.ModificarToken("");
        })
        .catch((error: Object) => {
          console.log("Error cerrando sesion");
          console.log(error);
        });
    },

    CerrarSesion(): void {
      //let accedio = await this.UsuarioAccedioCorrectamente();
      signOut(this.ObtenerAutenticacion())
        .then(() => {
          if (this.route.path !== "/Login") {
            this.uid = "";
            this.rol = "";
            this.apiStore.ModificarToken("");
            this.router.replace({ path: "/Login" });
          }
        })
        .catch((error: Object) => {
          console.log("Error cerrando sesion");
          console.log(error);
        });
    },

    ObtenerAutenticacion() {
      return this.auth as Auth;
    },

    ObtenerProovedorActual() {
      return this.proveedorActual;
    },

    ModificarProovedorActual(provedoorNuevo: number) {
      this.proveedorActual = provedoorNuevo;
    },

    ModificarRol(nuevoRol: string) {
      this.rol = nuevoRol;
    },

    ModificarUid(nuevoUid: any) {
      this.uid = nuevoUid;
    },

    /* CerrarSesionSinRuta(autenticacion: any): void {
      //let accedio = await this.UsuarioAccedioCorrectamente();
      signOut(autenticacion)
        .then(() => {
          this.uid = "";
          this.rol = -1;
        })
        .catch((error: Object) => {
          console.log("Error cerrando sesion");
          console.log(error);
        });
    },*/

    CerrarSesionAutenticacion(autenticacion: any): void {
      //let accedio = await this.UsuarioAccedioCorrectamente();
      signOut(autenticacion)
        .then(() => {
          if (this.route.path !== "/Login") {
            this.uid = "";
            this.rol = "";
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
    ObtenerProovedor: (state) => state.proveedorActual,
    ObtenerRolUsuario: (state) => state.rol,
  },
});

//Final de la clase

/* modificarPersistencia() {
      setPersistence(getAuth(), inMemoryPersistence)
      .then(() => {
        if (_.isEmpty(this.provider)) {
          const persistencia = new GoogleAuthProvider();
          this.provider = persistencia;
          // In memory persistence will be applied to the signed in Google user
          // even though the persistence was set to 'none' and a page redirect
          // occurred.
          signInWithRedirect(getAuth(), this.provider);
        }
      })
      .catch((error: Object) => {
        console.log("error: " + error);
      });
      console.log("Persistencia modificada");
    }, */

/* promesa = await setPersistence(getAuth(), browserSessionPersistence)
          .then(() => {
            return signInWithEmailAndPassword(
              getAuth(),
              user.value,
              contraseñaCifrada
            );
          })
          .catch((error: any) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode, " ", errorMessage);
          }); */

/* async EnviarPeticion(url: string, method: string, body: any) {
      const application = "application/json";
      let opcion =
        body === null || body === undefined || body === _.isEmpty(body)
          ? false
          : true;
      if (opcion) {
        fetch(url, {
          method: method,
          body: JSON.stringify(body),
          headers: {
            "Content-Type": application,
          },
        });
      } else {
        fetch(url, {
          method: method,
          headers: {
            "Content-Type": application,
          },
        });
      }
    },

    async EnviarPeticionRespuesta(url: string, method: string, body: any) {
      const application = "application/json";
      let opcion =
        body === null || body === undefined || body === _.isEmpty(body)
          ? false
          : true;
      let informacion;
      if (opcion) {
        informacion = await fetch(url, {
          method: method,
          body: JSON.stringify(body),
          headers: {
            "Content-Type": application,
          },
        });
      } else {
        informacion = await fetch(url, {
          method: method,
          headers: {
            "Content-Type": application,
          },
        });
      }
      const data = await informacion.json();
      return data;
    }, */

/* ProtejerRutas() {
      if (_.isEmpty(this.router)) {
        return;
      }

      this.router.beforeEach(async (to, from, next) => {
        if (to.matched.some((record) => record.meta.requiresAuth)) {
          const usuario = await this.ObtenerUsuarioActual();

          if (usuario) {
            console.log("Logueados...");
            //Si estamos logueados y queremos entrar a login entonces
            if (to.fullPath === "/Login") {
              console.log("Vamos para login");
              switch (this.rol) {
                case 1:
                  next("/"); //Rol 1
                  break;
                case 2:
                  next("/Publicaciones"); //Rol 2
                  break;
                case 3:
                  next("/Principal"); //Rol 3
                  break;
              }
            }
            if (from.fullPath !== "/Login") {
              const resultado = this.negarRutasProhibidas(to.fullPath);

              if (resultado) {
                next();
              } else {
                this.CerrarSesionSinRuta();
                next("/Login");
              }
            } else {
              next();
            }
          } else {
            next("/Login");
          }
        } else {
          next();
        }
      });
    }, */

/* ProtejerRutas() {
      if (_.isEmpty(this.router)) {
        return;
      }

      this.router.beforeEach(async (to, from, next) => {
        const usuario = await this.ObtenerUsuarioActual();
        if (to.matched.some((record) => record.meta.requiresAuth)) {
          //Si esta autenticado
          if (usuario) {
            //Primero los casos de error
            //Esta intentando acceder a una pagina distinta de loguin
            if (to.fullPath !== "/Login") {
              const permiso = this.PermitirAccesoRutas(to.fullPath);
              if (!permiso) {
                this.CerrarSesionSinRuta();
                next("/Login");
              } else {
                next();
              }
            }
            //No esta autenticado
          } else {
            next("/Login");
          }
        } else {
          next();
        }
      });
    }, */

//verificar si esta logueado e intenta entrar a loguin bloquear la ruta
/* ProtejerRutas() {
      if (!_.isEmpty(this.router)) {
        this.router.beforeEach(async (to, from, next) => {
          //hasta, desde, siguiente
          if (to.matched.some((record) => record.meta.requiresAuth)) {
            let usuario = await this.ObtenerUsuarioActual();
            if (usuario) {
              //Diferenciar entre cliente, empresa, administrado y empleado
              //Si esta logueado y esta logueado como cliente permite solamente las paginas del cliente
              if (from.fullPath !== "/Login") {
                let resultado = this.negarRutasProhibidas(to.fullPath);
                if (resultado) {
                  next();
                } else {
                  this.CerrarSesionSinRuta();
                  next("/Login");
                }
              } else {
                next();
              }
            } else {
              //No esta autenticado
              next("/Login");
            }
          } else {
            next();
          }
        });
      }
    }, */

/* ProtejerRutas() {
      if (_.isEmpty(this.router)) {
        return;
      }
    
      this.router.beforeEach(async (to, from, next) => {
        const usuario = await this.ObtenerUsuarioActual();
    
        if (to.fullPath === "/Login" && usuario) {
          // Si el usuario está autenticado y trata de ir a /Login, cancelar la navegación
          next(from.fullPath || "/");
          return;
        }
    
        if (to.matched.some((record) => record.meta.requiresAuth)) {
          // Si está autenticado
          if (usuario) {
            // Primero los casos de error
            // Está intentando acceder a una página distinta de Login
            if (to.fullPath !== "/Login") {
              const permiso = this.PermitirAccesoRutas(to.fullPath);
              if (!permiso) {
                this.CerrarSesionSinRuta();
                next("/Login");
              } else {
                next();
              }
            }
            // No está autenticado
          } else {
            next("/Login");
          }
        } else {
          next();
        }
      });
    }, */
