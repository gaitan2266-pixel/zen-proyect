//HttpGet - Obtener un recurso
//HttpPost - Crear un nuevo recurso
//HttpPut - Actualizar  un recurso existente
//HttpDelete Eliminar un recurso existente
//Patch - Actualiza un recurso existente solo con cambios

import UsuarioClase from "src/clases/Usuario";

import { ApiStore } from "src/stores/ApiStore";

import { Ref, ref } from "vue";

class ServicioUsuario {
  private apiStore: any;
  private usuario: Ref<UsuarioClase>;
  private usuarios: Ref<Array<UsuarioClase>>;
  private nombresUsuarios: Ref<Array<string>>;

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  constructor() {
    this.apiStore = ApiStore();
    this.usuario = ref<UsuarioClase>(new UsuarioClase());
    this.usuarios = ref<Array<UsuarioClase>>([]);
    this.nombresUsuarios = ref<Array<string>>([]);
  }

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  async ObtenerUsuarioPeticion(modelUsuario: Ref<string>) {
    for (let i = 0; i < this.usuarios.value.length; i++) {
      if (this.usuarios.value[i].usuario == modelUsuario.value) {
        this.usuario.value = this.usuarios.value[i];
        break;
      }
    }
  }

  public ObtenerUsuario(): Ref<UsuarioClase> {
    return this.usuario;
  }

  CrearUsuario(usuario: UsuarioClase) {}

  ActualizarUsuario(usuario: UsuarioClase) {}

  public DesactivarUsuario(): void {}

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  async ObtenerUsuariosPeticion() {
    const token = this.apiStore.ObtenerToken();
    let url = this.apiStore.urlBackendElegida + "api/Usuario/ObtenerUsuarios";
    this.usuarios.value = await this.apiStore.EnviarPeticionTokenBearerRespuesta(
      url,
      "GET",
      null,
      token
    );

    for (let index = 0; index < this.usuarios.value.length; index++) {
      this.nombresUsuarios.value[index] = this.usuarios.value[index].usuario;
    }
  }

  public ObtenerUsuarios(): Ref<Array<UsuarioClase>> {
    return this.usuarios;
  }

  public ObtenerNombresUsuarios(): Ref<Array<string>> {
    return this.nombresUsuarios;
  }

  public DesactivarUsuarios(usuarios: Ref<Array<UsuarioClase>>): void {}
}

export default ServicioUsuario;
