//HttpGet - Obtener un recurso
//HttpPost - Crear un nuevo recurso
//HttpPut - Actualizar  un recurso existente
//HttpDelete Eliminar un recurso existente
//Patch - Actualiza un recurso existente solo con cambios
import Domicilio from "src/clases/Domicilio";

import DomicilioUbicacionClase from "src/clases/DomicilioUbicacion";

import { ApiStore } from "src/stores/ApiStore";

import { ConnectionError, ValidationError } from "src/tools/Errors/ErrorHandling";
import { validateDomicilio } from "src/tools/Errors/Validations/DomicilioValidation";

import { ref, Ref } from "vue";

class ServicioDomicilio {
  private apiStore: any;
  private domicilioClase: Ref<Domicilio>;
  private domicilio: Ref<DomicilioUbicacionClase>;
  private domicilios: Ref<Array<DomicilioUbicacionClase>>;

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  constructor() {
    this.apiStore = ApiStore();

    this.domicilioClase = ref<Domicilio>(new Domicilio());

    this.domicilio = ref<DomicilioUbicacionClase>(
      new DomicilioUbicacionClase()
    );

    this.domicilios = ref<Array<DomicilioUbicacionClase>>([]);
  }

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  async ObtenerDomicilioPeticion() {}

  ObtenerDomicilio() {
    return this.domicilio;
  }

  CrearDomicilio(domicilio: DomicilioUbicacionClase) {}

  public ActualizarDomicilio(domicilio: Ref<DomicilioUbicacionClase>): void {
    this.domicilio = domicilio;
  }

  public ActualizarDomicilioClase(domicilio: Ref<Domicilio>) {
    try {
      validateDomicilio(domicilio.value);
      this.domicilioClase = domicilio;
    } catch (e) {
      if (e instanceof ValidationError) {
        setTimeout(() => {
          validateDomicilio(domicilio.value);
        });
      }
      if (e instanceof ConnectionError) {
        setTimeout(() => {
          validateDomicilio(domicilio.value);
        });
      }
    }
  }
  

  public DesactivarDomicilio(): void {}

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  async ObtenerDomiciliosPeticion(idUsuario: number): Promise<void> {
    let url =
      this.apiStore.urlBackendElegida +
      "api/Domicilio/ObtenerDomicilioUsuario/" +
      idUsuario;
    this.domicilios.value = await this.apiStore.EnviarPeticionRespuesta(
      url,
      "POST",
      null
    );
  }

  ObtenerDomicilios() {
    return this.domicilios;
  }

  DesactivarDomicilios(): void {} //Eliminar Domicilios
}

export default ServicioDomicilio;
