interface Producto {
  idProducto: number;
  imagen: string;
  titulo: string;
  precio: number;
  color: string;
  cantidad: number;
  descripcion: string;
  idEmpresa: number;
  idCategoria: number;
  imagenes: string[];
}

export default Producto;
