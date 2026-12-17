import { CONFIG } from "../config";
import type { CategoriaItem, RespuestaCategorias } from "../types/Categoria";

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.CATEGORIAS;

export const fetchCategorias = async (signal?: AbortSignal): Promise<CategoriaItem[]> => {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Error al obtener categorías: ${response.status} ${response.statusText}`);
  }
  const jsonData: RespuestaCategorias = await response.json();
  return jsonData.data;
};
