//HttpGet - Obtener un recurso
//HttpPost - Crear un nuevo recurso
//HttpPut - Actualizar  un recurso existente
//HttpDelete Eliminar un recurso existente
//Patch - Actualiza un recurso existente solo con cambios

import ImagenClase from "src/clases/Imagen";
import ProductoClase from "src/clases/Producto";

import { ApiStore } from "src/stores/ApiStore";

import { ref, Ref } from "vue";

class ServicioImagen {
  private apiStore: any;
  private imagen: Ref<ImagenClase>;
  private imagenes: Ref<Array<ImagenClase>>;
  private direccionImagenes: Ref<Array<string>>;

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  constructor() {
    this.apiStore = ApiStore();
    this.imagen = ref<ImagenClase>(new ImagenClase());
    this.imagenes = ref<Array<ImagenClase>>([]);
    this.direccionImagenes = ref<Array<string>>([]);
  }

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  ObtenerImagenPeticion() {}

  ObtenerImagen(idCarrito: number) {}

  CrearImagen(imagen: ImagenClase) {}

  ActualizarImagen(imagen: ImagenClase) {}

  DesactivarImagen() {}

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  async ObtenerImagenesCompletaPeticion(productoSeleccionado: ProductoClase) {
    let url =
      this.apiStore.urlBackendElegida +
      "api/Imagenes/ObtenerImagenesProducto/" +
      productoSeleccionado.idProducto;
    this.imagenes.value = await this.apiStore.EnviarPeticionRespuesta(
      url,
      "GET",
      null
    );
  }

  ObtenerImagenes(): Ref<Array<ImagenClase>> {
    return this.imagenes;
  }

  async ObtenerDireccionImagenesPeticion(id: number) {
    let url = this.apiStore.urlBackendElegida + "api/Imagenes/ObtenerImagenes";

    this.direccionImagenes.value = await this.apiStore.EnviarPeticionRespuesta(
      url,
      "POST",
      id
    );
  }

  ObtenerDireccionImagenes(): Ref<Array<string>> {
    return this.direccionImagenes;
  }

  DesactivarImagenes() {}
}

export default ServicioImagen;
