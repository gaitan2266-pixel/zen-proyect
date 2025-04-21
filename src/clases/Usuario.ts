class Usuario {
  public idUsuario: number;
  public usuario: string;
  public contraseña: string;
  public celular: string;
  public idRol: number;

  constructor() {
    this.idUsuario = 0;
    this.usuario = "";
    this.contraseña = "";
    this.celular = "";
    this.idRol = 0;
  }

  public getIdUsuario(): number {
    return this.idUsuario;
  }

  public setIdUsuario(idUsuario: number): void {
    this.idUsuario = idUsuario;
  }

  public getUsuario(): string {
    return this.usuario;
  }

  public setUsuario(usuario: string): void {
    this.usuario = usuario;
  }

  public getContraseñA(): string {
    return this.contraseña;
  }

  public setContraseñA(contraseña: string): void {
    this.contraseña = contraseña;
  }

  public getCelular(): string {
    return this.celular;
  }

  public setCelular(celular: string): void {
    this.celular = celular;
  }

  public getIdRol(): number {
    return this.idRol;
  }

  public setIdRol(idRol: number): void {
    this.idRol = idRol;
  }
}

export default Usuario;
