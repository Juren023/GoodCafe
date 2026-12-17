export interface ProductoItem {
  Id: number;
  Nombre: string;
  IdSubCategoria: number;
  Precio: number | string;
  Descripcion: string;
  Img: string;
  Rating: number;
  Stock: number;

}

export interface RespuestaProducto {
  success: boolean;
  data: ProductoItem[];
}

export interface ProductoDetalle extends ProductoItem {
  Detalle: string | null;
  Valoraciones: number;
}

export interface RespuestaProductoDetalle {
  success: boolean;
  data: ProductoDetalle[];
}