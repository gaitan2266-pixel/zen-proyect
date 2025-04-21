//HttpGet - Obtener un recurso
//HttpPost - Crear un nuevo recurso
//HttpPut - Actualizar  un recurso existente
//HttpDelete Eliminar un recurso existente
//Patch - Actualiza un recurso existente solo con cambios

import ClienteClase from "src/clases/Cliente";
import { ApiStore } from "src/stores/ApiStore";
import { Ref, ref } from "vue";

class ServicioCliente {
  private apiStore: any;
  private cliente: Ref<ClienteClase>;
  private clientes: Ref<Array<ClienteClase>>;

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  constructor() {
    this.apiStore = ApiStore();
    this.cliente = ref<ClienteClase>(new ClienteClase());
    this.clientes = ref<Array<ClienteClase>>([]);
  }

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  async ObtenerClientePeticion() {}

  ObtenerCliente() {
    return this.cliente;
  }

  CrearCliente(cliente: ClienteClase) {}

  public ActualizarCliente(cliente: Ref<ClienteClase>): void {
    this.cliente = cliente;
  }

  public DesactivarDomicilio(): void {}

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  async ObtenerClientesPeticion(idUsuario: number): Promise<void> {
    let url =
      this.apiStore.urlBackendElegida + "api/Domicilio/ObtenerDomicilioUsuario";
    this.clientes.value = await this.apiStore.EnviarPeticionRespuesta(
      url,
      "POST",
      idUsuario
    );
  }

  ObtenerClientes() {
    return this.clientes;
  }

  DesactivarClientes(): void {} //Eliminar Domicilios

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////
}

export default ServicioCliente;
