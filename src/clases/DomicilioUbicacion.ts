class DomicilioUbicacion {
  public idDomicilio: number;
  public ciudad: string;
  public direccion: string;
  public latitud: string;
  public longitud: string;

  constructor() {
    this.idDomicilio = 0;
    this.ciudad = "";
    this.direccion = "";
    this.latitud = "";
    this.longitud = "";
  }

  public getIdDomicilio(): number {
    return this.idDomicilio;
  }

  public setIdDomicilio(idDomicilio: number): void {
    this.idDomicilio = idDomicilio;
  }

  public getCiudad(): string {
    return this.ciudad;
  }

  public setCiudad(ciudad: string): void {
    this.ciudad = ciudad;
  }

  public getDireccion(): string {
    return this.direccion;
  }

  public setDireccion(direccion: string): void {
    this.direccion = direccion;
  }

  public getLatitud(): string {
    return this.latitud;
  }

  public setLatitud(latitud: string): void {
    this.latitud = latitud;
  }

  public getLongitud(): string {
    return this.longitud;
  }

  public setLongitud(longitud: string): void {
    this.longitud = longitud;
  }
}

export default DomicilioUbicacion;
