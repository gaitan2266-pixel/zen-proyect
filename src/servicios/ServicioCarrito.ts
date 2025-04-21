//HttpGet - Obtener un recurso
//HttpPost - Crear un nuevo recurso
//HttpPut - Actualizar  un recurso existente
//HttpDelete Eliminar un recurso existente
//Patch - Actualiza un recurso existente solo con cambios

import CarritoClase from "src/clases/Carrito";
import { ApiStore } from "src/stores/ApiStore";

import { ref, Ref } from "vue";

class ServicioCarrito {
  private apiStore: any;
  private carrito: Ref<CarritoClase>;
  private carritos: Ref<Array<CarritoClase>>;

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  constructor() {
    this.apiStore = ApiStore();
    this.carrito = ref<CarritoClase>(new CarritoClase());
    this.carritos = ref<Array<CarritoClase>>([]);
  }

  ObtenerCarrito(idCarrito: number) {}

  CrearCarrito(carrito: CarritoClase) {}

  ActualizarCarrito(carrito: CarritoClase) {}

  DesactivarCarrito(): void {}

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  ObtenerCarritos(idCarrito: number) {}

  CrearCarritos(carrito: CarritoClase) {}

  ActualizarCarritos(carrito: CarritoClase) {}

  DesactivarCarritos(): void {}
}

export default ServicioCarrito;
