import { CONFIG } from "../config";
import type { ProductoDetalle, ProductoItem, RespuestaProducto, RespuestaProductoDetalle } from "../types/Producto";

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.PRODUCTOS;

export const fetchProductos = async (
  signal?: AbortSignal,
): Promise<ProductoItem[]> => {
  const response = await fetch(API_URL, { signal });
  const jsonData: RespuestaProducto = await response.json();
  if (!response.ok) {
    throw new Error(`Error al obtener productos: ${response.status} ${response.statusText}`);
  }

  return jsonData.data;
};

export const fetchProductosById = async (
  idproducto: number,
  signal?: AbortSignal,
): Promise<ProductoDetalle[]> => {
  const url = `${API_URL}/${idproducto}`;

  const response = await fetch(url, { signal });
  const jsonData: RespuestaProductoDetalle = await response.json();
  if (!response.ok) {
    throw new Error(`Error al obtener productos: ${response.status} ${response.statusText}`);
  }

  return jsonData.data;
};