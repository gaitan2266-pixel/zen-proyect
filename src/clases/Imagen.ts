class Imagen {
  public idImagen: number;
  public idProducto: number;
  public direccion: string;

  constructor(){
    this.idImagen = 0;
    this.idProducto = 0;
    this.direccion = "";
  }

    public getIdImagen(): number {
        return this.idImagen;
    }

    public setIdImagen(idImagen: number): void {
        this.idImagen = idImagen;
    }

    public getIdProducto(): number {
        return this.idProducto;
    }

    public setIdProducto(idProducto: number): void {
        this.idProducto = idProducto;
    }

    public getDireccion(): string {
        return this.direccion;
    }

    public setDireccion(direccion: string): void {
        this.direccion = direccion;
    }




}



export default Imagen;
