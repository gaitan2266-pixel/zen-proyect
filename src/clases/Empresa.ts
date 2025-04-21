class Empresa {
  public idEmpresa: number;
  public nombre: string;
  public nit: string;
  public idUsuario: number;

  constructor() {
    this.idEmpresa = 0;
    this.nombre = "";
    this.nit = "";
    this.idUsuario = 0;
  }

  public getIdEmpresa(): number {
    return this.idEmpresa;
  }

  public setIdEmpresa(idEmpresa: number): void {
    this.idEmpresa = idEmpresa;
  }

  public getNombre(): string {
    return this.nombre;
  }

  public setNombre(nombre: string): void {
    this.nombre = nombre;
  }

  public getNit(): string {
    return this.nit;
  }

  public setNit(nit: string): void {
    this.nit = nit;
  }

  public getIdUsuario(): number {
    return this.idUsuario;
  }

  public setIdUsuario(idUsuario: number): void {
    this.idUsuario = idUsuario;
  }
}
export default Empresa;
