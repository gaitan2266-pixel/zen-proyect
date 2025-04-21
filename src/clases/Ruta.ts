class Ruta {
  public rutaOrigen: string;
  public rutaDestino: string;

  constructor() {
    this.rutaOrigen = "";
    this.rutaDestino = "";
  }

  public getrutaOrigen(): string {
    return this.rutaOrigen;
  }

  public setrutaOrigen(rutaDestino: string): void {
    this.rutaDestino = rutaDestino;
  }

  public getrutaDestino(): string {
    return this.rutaDestino;
  }

  public setrutaDestino(rutaDestino: string): void {
    this.rutaDestino = rutaDestino;
  }
}

export default Ruta;
