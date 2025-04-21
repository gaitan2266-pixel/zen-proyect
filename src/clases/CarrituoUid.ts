class Carrito {
  public idCarrito: number;
  public cantidad: number;
  public idProducto: number;
  public idCliente: number;
  public uid: string;

  constructor() {
    this.idCarrito = 0;
    this.cantidad = 0;
    this.idProducto = 0;
    this.idCliente = 0;
    this.uid = "";
  }

  public getUid(): string {
    return this.uid;
  }

  public setUid(idCarrito: string): void {
    this.uid = idCarrito;
  }

  public getIdCarrito(): number {
    return this.idCarrito;
  }

  public setIdCarrito(idCarrito: number): void {
    this.idCarrito = idCarrito;
  }

  public getCantidad(): number {
    return this.cantidad;
  }

  public setCantidad(cantidad: number): void {
    this.cantidad = cantidad;
  }

  public getIdProducto(): number {
    return this.idProducto;
  }

  public setIdProducto(idProducto: number): void {
    this.idProducto = idProducto;
  }

  public getIdCliente(): number {
    return this.idCliente;
  }

  public setIdCliente(idCliente: number): void {
    this.idCliente = idCliente;
  }
}

export default Carrito;
