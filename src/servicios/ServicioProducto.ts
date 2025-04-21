//HttpGet - Obtener un recurso
//HttpPost - Crear un nuevo recurso
//HttpPut - Actualizar  un recurso existente
//HttpDelete Eliminar un recurso existente
//Patch - Actualiza un recurso existente solo con cambios

import ProductoClase from "src/clases/Producto";
import { ApiStore } from "src/stores/ApiStore";
import { FirebaseStore } from "src/stores/FirebaseStore";

import {
  ConnectionError,
  ValidationError,
} from "src/tools/Errors/ErrorHandling";

import { ref, Ref } from "vue";

class ServicioProducto {
  private firebaseStore: any;
  private apiStore: any;
  private producto: Ref<ProductoClase>;
  private productos: Ref<Array<ProductoClase>>;

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  constructor() {
    this.firebaseStore = FirebaseStore();
    this.apiStore = ApiStore();
    this.producto = ref<ProductoClase>(new ProductoClase());
    this.productos = ref<Array<ProductoClase>>([]);
  }

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  async ObtenerProductoPeticion(id: number) {
    let url = this.apiStore.urlBackendElegida + "api/Producto/ObtenerProducto";

    this.producto.value = await this.apiStore.EnviarPeticionRespuesta(
      url,
      "POST",
      id
    );
  }

  ObtenerProducto() {
    return this.producto;
  }

  CrearProducto(producto: ProductoClase) {}

  ActualizarProducto(producto: ProductoClase) {}

  DesactivarProducto() {}

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  async ObtenerTodosProductos(TokenRecibido: string): Promise<ProductoClase[]> {
    //estamos haciendo una consulta a la api de get de producto pero todavia no estamos enviando el token
    /* this.productos.value = await this.apiStore.EnviarPeticionRespuesta(
      url,
      "GET",
      null
      ); */
    let url = this.apiStore.urlBackendElegida + "api/Producto";
    let tokenRecibido = this.apiStore.ObtenerToken();

    try {
      this.productos.value = await this.GetProducts(url, tokenRecibido);
    } catch (error) {
      console.error("Error al obtener productos:", error);
      // Manejar el error (por ejemplo, mostrar un mensaje al usuario)
    }
    return this.productos.value;
  }

  async GetProducts(url: string, token: string) {
    return await await this.apiStore.EnviarPeticionTokenBearerRespuesta(
      url,
      "GET",
      null,
      token
    );
  }

  /* async ObtenerProductosCarritoPeticion() {
    //Refactorizar en el backend
    let url =
      this.apiStore.urlBackendElegida + "api/Producto/ObtenerProductosCarrito";
    let uid = this.firebaseStore.uid;

    //Correo: 1, google: 2, facebook: 3, 0 ninguno
    let proovedorSesion = this.firebaseStore.ObtenerProovedorActual();
    console.log(
      proovedorSesion == 1
        ? "Correo"
        : proovedorSesion == 2
        ? "Google"
        : "Facebook"
    );
    let token = this.apiStore.ObtenerToken();

    //Si el proovedor es correo entonces enviarla peticion con el token bearer y esperamos una respuesta
    //del servidor
    try {
      let productos = await this.apiStore.EnviarPeticionTokenBearerRespuesta(
        url,
        "POST",
        uid,
        token
      );

      let codigoRespuesta = await this.apiStore.ObtenerCodigoRespuesta();
      if (productos != null && codigoRespuesta === 200) {
        this.productos.value = productos;
      } else {
        console.log("Error al obtener productos");
        if (codigoRespuesta === 401) {
          console.log("No estás autorizado para acceder a este recurso.");
        } else if (codigoRespuesta === 404) {
          console.log("El recurso solicitado no existe.");
        }
      }
    } catch (error) {
      console.error(error);
      // Puedes mostrar un mensaje al usuario o realizar otra acción
    }
  } */

  async ObtenerProductosCarrito() {
    const url = this.ObtenerUrlProductosCarrito();
    const uid = this.firebaseStore.uid;
    const token = this.apiStore.ObtenerToken();

    try {
      const productos = await this.ObtenerProductosRequest(url, uid, token);
      this.ManejarRespuesta(productos);
    } catch (error) {
      console.error(error);
    }
  }

  ObtenerUrlProductosCarrito() {
    return (
      this.apiStore.urlBackendElegida + "api/Producto/ObtenerProductosCarrito"
    );
  }

  async ObtenerProductosRequest(url: string, uid: string, token: string) {
    return await this.apiStore.EnviarPeticionTokenBearerRespuesta(
      url,
      "POST",
      uid,
      token
    );
    //return await this.apiStore.EnviarPeticionRespuesta(url, "POST", uid);
  }

  ManejarRespuesta(productos: any) {
    if (productos && this.apiStore.ObtenerCodigoRespuesta() === 200) {
      this.productos.value = productos;
    } else {
      console.log(this.apiStore.ObtenerMensajeError());
    }
  }

  async ObtenerProductosEmpresaPeticion(): Promise<void> {
    //Refactorizar en el backend
    let url =
      this.apiStore.urlBackendElegida + "api/Producto/ObtenerProductosEmpresa";
    let uid = this.firebaseStore.uid;
    let tokenRecibido = await this.apiStore.ObtenerToken();

    this.productos.value = await this.apiStore.EnviarPeticionTokenBearerRespuesta(
      url,
      "POST",
      uid,
      tokenRecibido
    );
  }

  async ObtenerProductosPeticion(idEmpresa: number) {
    let url =
      this.apiStore.urlBackendElegida + "api/Producto/ObtenerProductosEmpresa";
    let tokenRecibido = await this.apiStore.ObtenerToken();

    this.productos.value = await this.apiStore.EnviarPeticionTokenBearerRespuesta(
      url,
      "POST",
      this.firebaseStore.uid,
      tokenRecibido
    );
  }

  ObtenerProductos(): Ref<Array<ProductoClase>> {
    return this.productos;
  }

  DesactivarProductos(productos: Ref<Array<ProductoClase>>): void {}
}

export default ServicioProducto;
