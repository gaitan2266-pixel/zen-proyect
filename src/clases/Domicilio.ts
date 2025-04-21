class Domicilio {
  public idDomicilio: number;
  public idCliente: number;
  public nombreCompleto: string;
  public apellidoCompleto: string;
  public fechaNacimiento: string;
  public idUsuario: number;

  constructor() {
    this.idDomicilio = 0;
    this.idCliente = 0;
    this.nombreCompleto = "";
    this.apellidoCompleto = "";
    this.fechaNacimiento = "";
    this.idUsuario = 0;
  }

  public getIdDomicilio(): number {
    return this.idDomicilio;
  }

  public setIdDomicilio(idDomicilio: number): void {
    this.idDomicilio = idDomicilio;
  }

  public getIdCliente(): number {
    return this.idCliente;
  }

  public setIdCliente(idCliente: number): void {
    this.idCliente = idCliente;
  }

  public getNombreCompleto(): string {
    return this.nombreCompleto;
  }

  public setNombreCompleto(nombreCompleto: string): void {
    this.nombreCompleto = nombreCompleto;
  }

  public getApellidoCompleto(): string {
    return this.apellidoCompleto;
  }

  public setApellidoCompleto(apellidoCompleto: string): void {
    this.apellidoCompleto = apellidoCompleto;
  }

  public getFechaNacimiento(): string {
    return this.fechaNacimiento;
  }

  public setFechaNacimiento(fechaNacimiento: string): void {
    this.fechaNacimiento = fechaNacimiento;
  }

  public getIdUsuario(): number {
    return this.idUsuario;
  }

  public setIdUsuario(idUsuario: number): void {
    this.idUsuario = idUsuario;
  }
}

export default Domicilio;
