/* import { defineStore } from "pinia";

import { CorreoLoginProviderStore } from "./CorreoLoginProviderStore";
import { GoogleLoginProviderStore } from "./GoogleLoginProviderStore";
import { FacebookLoginProviderStore } from "./FacebookLoginProviderStore";

import { Auth, getAuth } from "firebase/auth";

//Obtener los datos del usuario del Proveedor que se esta utilizando
//en ese momento ya sea correo, facebook o google.
export const DataUsuarioStore = defineStore("DataUsuarioStore", {
  state: () => ({
    uid: "",
    rol: -1,
    usuario: {},
    proveedorActual: 0, //Puede ser correo: 1, google: 2, facebook: 3, 0 ninguno
    correoProvider: CorreoLoginProviderStore(),
    googleProvider: GoogleLoginProviderStore(),
    facebookProvider: FacebookLoginProviderStore(),
    autenticacionProveedor: {},
  }),

  actions: {
    ObtenerUsuarioActual() {
      return new Promise((resolve, reject) => {
        this.autenticacionProveedor = getAuth();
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

    ObtenerAutenticacionProovedor(): any {
      let autenticacion: any;
      switch (this.proveedorActual) {
        case 1: //Correo
          this.autenticacionProveedor = this.correoProvider.ObtenerAutenticacion();
          break;
        case 2: //Google
          this.autenticacionProveedor = this.googleProvider.ObtenerAutenticacion();
          break;
        case 3: //Facebook
          this.autenticacionProveedor = this.facebookProvider.ObtenerAutenticacion();
          break;
      }
    },

    ModificarUsuario(newUser: any) {
      this.usuario = newUser;
    },

    ModificarProovedorActual(nuevo: number) {
      this.proveedorActual = nuevo;
    },

    ModificarRol(rol: number) {
      this.rol = rol;
    },

    ObtenerAutenticacion() {
      return this.autenticacionProveedor as Auth;
    },
  },

  getters: {
    ObtenerRol: (state) => state.rol,
    ObtenerUid: (state) => state.uid,
    ObtenerUsuario: (state) => state.usuario,
    ObtenerProovedorActual: (state) => state.proveedorActual,
  },
});
 */