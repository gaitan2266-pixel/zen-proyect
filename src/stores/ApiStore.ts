import { defineStore } from "pinia";
import _, { map, object } from "underscore";

export const ApiStore = defineStore("ApiStore", {
  state: () => ({
    urlBackendLocal: "https://localhost:44383/",
    urlBackendRemota: "https://ecommerceproyectapi.azurewebsites.net/",
    urlBackendElegida: "https://localhost:5001/",
    serverStatus: "",
    codigoRespuesta: 0,
    mensajesError: "",
    token: "",
  }),

  actions: {
    async EnviarPeticion(url: string, method: string, body: any) {
      const application = "application/json";

      const requestOptions: RequestInit = {
        method: method,
        headers: {
          "Content-Type": application,
        },
      };

      if (body !== null && body !== undefined && !_.isEmpty(body)) {
        requestOptions.body = JSON.stringify(body);
      }

      try {
        const response = await fetch(url, requestOptions);
        this.ModificarCodigoRespuesta(response.status);
      } catch (error) {
        // Manejo de errores
        console.error("Error al enviar la petición:", error);
        throw error;
      }
    },

    async EnviarPeticionRespuesta(url: string, method: string, body: any) {
      let data;
      try {
        const application = "application/json";

        const requestOptions: RequestInit = {
          method: method,
          headers: {
            "Content-Type": application,
          },
        };

        if (body !== null && body !== undefined && !_.isEmpty(body)) {
          requestOptions.body = JSON.stringify(body);
        }

        const response = await fetch(url, requestOptions);
        this.ModificarCodigoRespuesta(response.status);
        data = await response.json();
      } catch (error: any) {
        console.log("Error en PeticiónRespuesta: ", error);
      }
      return data;
    },

    async EnviarPeticionRespuestaSinJson(
      url: string,
      method: string,
      body: any
    ) {
      const application = "application/json";
      let mensaje = "";

      const requestOptions: RequestInit = {
        method: method,
        headers: {
          "Content-Type": application,
        },
      };

      if (body !== null && body !== undefined && !_.isEmpty(body)) {
        requestOptions.body = JSON.stringify(body);
      }

      const response = await fetch(url, requestOptions);
      return response.json();

      /*  try {
        const response = await fetch(url, requestOptions);

        if (response.ok) {
          this.serverStatus = "Online";
          this.ModificarCodigoRespuesta(response.status);
          return response.json();
        } else {
          this.serverStatus = "Servidor en mantenimiento";
          throw new Error(`Error en la solicitud: ${response.status}`);
        }
      } catch (error) {
        this.serverStatus = "Servidor en mantenimiento";
        throw new Error(`Error al verificar el estado del servidor: ${error}`);
      } */
    },

    async EnviarPeticionToken(
      url: string,
      method: string,
      body: any,
      tokenBearer: string
    ) {
      const application = "application/json";

      const requestOptions: RequestInit = {
        method: method,
        headers: {
          "Content-Type": application,
          Authorization: "Bearer " + tokenBearer,
        },
      };

      if (body !== null && body !== undefined && !_.isEmpty(body)) {
        requestOptions.body = JSON.stringify(body);
      }

      try {
        const response = await fetch(url, requestOptions);
        this.ModificarCodigoRespuesta(response.status);
      } catch (error) {
        // Manejo de errores
        console.error("Error al enviar la petición:", error);
        throw error;
      }
    },

    /* async EnviarPeticionTokenBearerRespuesta(
      url: string,
      method: string,
      body: any,
      tokenBearer: string
    ) {
      const application = "application/json";

      const requestOptions: RequestInit = {
        method: method,
        headers: {
          "Content-Type": application,
          Authorization: "Bearer " + tokenBearer,
        },
      };

      if (body !== null && body !== undefined && !_.isEmpty(body)) {
        requestOptions.body = JSON.stringify(body);
      }

      console.log({ url });
      console.log({ requestOptions });
      console.log({ body });

      const response = await fetch(url, requestOptions);
      this.ModificarCodigoRespuesta(response.status);
      const data = await response.json();

      return data;
    }, */

    async EnviarPeticionTokenBearerRespuesta(
      url: string,
      method: string,
      body: any,
      tokenBearer: string
    ) {
      if (!tokenBearer) {
        throw new Error("No hay token de autenticación");
      }

      const application = "application/json";
      const requestOptions: RequestInit = {
        method: method,
        headers: {
          "Content-Type": application,
          Authorization: `Bearer ${tokenBearer}`,
        },
      };

      if (body !== null && body !== undefined && !_.isEmpty(body)) {
        requestOptions.body = JSON.stringify(body);
      }

      try {
        const response = await fetch(url, requestOptions);
        this.ModificarCodigoRespuesta(response.status);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
      } catch (error) {
        console.error("Error en la petición:", error);
        throw error;
      }
    },

    async EnviarPeticionTokenRespuesta(
      url: string,
      method: string,
      body: any,
      token: string
    ) {
      const application = "application/json";

      const requestOptions: RequestInit = {
        method: method,
        headers: {
          "Content-Type": application,
          Authorization: token,
        },
      };

      if (body !== null && body !== undefined && !_.isEmpty(body)) {
        requestOptions.body = JSON.stringify(body);
      }

      const response = await fetch(url, requestOptions);
      this.ModificarCodigoRespuesta(response.status);
      const data = await response.json();

      return data;
    },

    async obtenerStatusServidor(): Promise<string> {
      const urlBase =
        this.urlBackendElegida + "api/BaseController/StatusServidor";
      const requestOptions: RequestInit = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      };

      try {
        const response = await fetch(urlBase, requestOptions);
        if (response.ok) {
          this.serverStatus = "Online";
        } else {
          this.serverStatus = "Error en la solicitud al servidor";
        }
        return this.serverStatus;
      } catch (error) {
        this.serverStatus = "Servidor en mantenimiento";
        return this.serverStatus;
      }
    },

    ObtenerStringRespuesta(codigoRespuesta: Number) {
      return codigoRespuesta === 200
        ? "Acceso correcto a los recursos"
        : codigoRespuesta === 401
        ? "No estás autorizado para acceder a este recurso."
        : codigoRespuesta === 404
        ? "El recurso solicitado no existe."
        : "";
    },

    ObtenerMensajeError(): string {
      this.mensajesError = this.ObtenerStringRespuesta(
        this.ObtenerCodigoRespuesta()
      );
      return this.mensajesError;
    },

    ObtenerToken(): string {
      return this.token;
    },

    ModificarToken(newtoken: any | undefined) {
      this.token = newtoken;
    },

    ObtenerCodigoRespuesta(): number {
      return this.codigoRespuesta;
    },

    ModificarCodigoRespuesta(codigoRespuesta: number): void {
      this.codigoRespuesta = codigoRespuesta;
    },

    ModificarMensajeError(mensajeError: string): void {
      this.mensajesError = mensajeError;
    },
  },
  getters: {
    /* ObtenerUsuario: (state) => state.usuario,
    ObtenerRol: (state) => state.rol,
    ObtenerUid: (state) => state.uid, */
  },
});
