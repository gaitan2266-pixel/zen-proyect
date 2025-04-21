class Producto {
  public idProducto: number;
  public imagen: string;
  public titulo: string;
  public precio: number;
  public color: string;
  public cantidad: number;
  public unidades: number;
  public descripcion: string;
  public idEmpresa: number;
  public idCategoria: number;
  public imagenes: Array<string>;

  public constructor() {
    this.idProducto = 0;
    this.imagen = "";
    this.titulo = "";
    this.precio = 0;
    this.color = "";
    this.cantidad = 0;
    this.unidades = 0;
    this.descripcion = "";
    this.idEmpresa = 0;
    this.idCategoria = 0;
    this.imagenes = [];
  }

  public getIdProducto(): number {
    return this.idProducto;
  }

  public setIdProducto(idProducto: number): void {
    this.idProducto = idProducto;
  }

  public getImagen(): string {
    return this.imagen;
  }

  public setImagen(imagen: string): void {
    this.imagen = imagen;
  }

  public getTitulo(): string {
    return this.titulo;
  }

  public setTitulo(titulo: string): void {
    this.titulo = titulo;
  }

  public getPrecio(): number {
    return this.precio;
  }

  public setPrecio(precio: number): void {
    this.precio = precio;
  }

  public getColor(): string {
    return this.color;
  }

  public setColor(color: string): void {
    this.color = color;
  }

  public getCantidad(): number {
    return this.cantidad;
  }

  public setCantidad(cantidad: number): void {
    this.cantidad = cantidad;
  }

  public getUnidades(): number {
    return this.unidades;
  }

  public setUnidades(unidades: number): void {
    this.unidades = unidades;
  }

  public getDescripcion(): string {
    return this.descripcion;
  }

  public setDescripcion(descripcion: string): void {
    this.descripcion = descripcion;
  }

  public getIdEmpresa(): number {
    return this.idEmpresa;
  }

  public setIdEmpresa(idEmpresa: number): void {
    this.idEmpresa = idEmpresa;
  }

  public getIdCategoria(): number {
    return this.idCategoria;
  }

  public setIdCategoria(idCategoria: number): void {
    this.idCategoria = idCategoria;
  }

  public getImagenes(): Array<string> {
    return this.imagenes;
  }

  public setImagenes(imagenes: Array<string>): void {
    this.imagenes = imagenes;
  }

  
}

export default Producto;
