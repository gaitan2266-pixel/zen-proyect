import { defineStore } from "pinia";

import _, { map, object } from "underscore";

import { useRoute, useRouter } from "vue-router";
import { FirebaseStore } from "./FirebaseStore";

//Ya funciona
export const ProtectionRoutesStore = defineStore("ProtectionRoutesStore", {
  state: () => ({
    route: useRoute(),
    router: useRouter(),
    store: FirebaseStore(),
  }),

  actions: {
    ProtejerRutas() {
      if (_.isEmpty(this.router)) {
        return;
      }

      this.router.beforeEach(async (to, from, next) => {
        const usuario = await this.store.ObtenerUsuarioActual();

        if (this.debeCancelarNavegacion(to, usuario)) {
          next(from.fullPath || "/");
          return;
        }

        if (this.rutaRequiereAutenticacion(to)) {
          if (usuario) {
            this.manipularAccesoRutas(to, next);
          } else {
            next("/Login");
          }
        } else {
          next();
        }
      });
    },

    debeCancelarNavegacion(to: any, usuario: any) {
      return to.fullPath === "/Login" && usuario;
    },

    rutaRequiereAutenticacion(to: any) {
      return to.matched.some(
        (record: { meta: { requiresAuth: any } }) => record.meta.requiresAuth
      );
    },

    manipularAccesoRutas(to: any, next: any) {
      if (this.intentaAccederDesdeLogin(to)) {
        next();
      } else {
        const permiso = this.PermitirAccesoRutas(to.fullPath);
        if (!permiso) {
          this.store.CerrarSesionSinRuta();
          next("/Login");
        } else {
          next();
        }
      }
    },

    PermitirAccesoRutas(paginaFinal: string): boolean {
      let rol = this.store.rol;
      switch (rol) {
        case "Empleado":
          return ![
            "/Principal",
            "/EditProduct",
            "/NewProduct",
            "/Publicaciones",
          ].includes(paginaFinal);
        case "Empresa":
          return ["/EditProduct", "/NewProduct", "/Publicaciones"].includes(
            paginaFinal
          );
        case "Administrador":
          return paginaFinal === "/Principal";
        default:
          return false;
      }
    },

    intentaAccederDesdeLogin(to: any) {
      return to.fullPath === "/Login";
    },
  },
  getters: {
    /* ObtenerAutenticacion: (state) => state.auth as Auth */
    /* ObtenerProovedor: (state) => state.provider,
      ObtenerRolUsuario: (state) => state.rol, */
  },
});
