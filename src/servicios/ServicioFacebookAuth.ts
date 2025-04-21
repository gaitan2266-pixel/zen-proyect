import UserDataFacebook from "src/clases/UserDataFacebook";
import { ApiStore } from "src/stores/ApiStore";
import { Ref, ref } from "vue";

class ServicioFacebookAuth {
  private apiStore: any;
  private tokenConfirmation: Ref<boolean>;

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  constructor() {
    this.apiStore = ApiStore();
    this.tokenConfirmation = ref<boolean>(false);
  }

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  /* ObtenerUsuarioFacebook() {
    return this.usuarioFacebook;
  }

  public ActualizarUsuarioFacebook(
    usuarioFacebook: Ref<UserDataFacebook>
  ): void {
    this.usuarioFacebook = usuarioFacebook;
  } */

  public getTokenConfirmation() {
    return this.tokenConfirmation.value;
  }

  public ActualizartokenConfirmation(tokenConfirmation: Ref<boolean>): void {
    this.tokenConfirmation = tokenConfirmation;
  }

  ////////////////////////////////////////////////
  ////////////////////////////////////////////////

  /* async ObtenerUsuarioFacebookPeticion(): Promise<void> {
    let url =
      this.apiStore.urlBackendElegida + "api/Usuario/ObtenerDatosTokenFacebook";
    this.tokenConfirmation.value = await this.apiStore.EnviarPeticionTokenRespuesta(
      url,
      "POST",
      this.apiStore.ObtenerToken()
    );
    //this.usuarioFacebook = respuesta.data;
  } */
}

export default ServicioFacebookAuth;
