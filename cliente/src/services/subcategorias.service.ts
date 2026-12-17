import { CONFIG } from "../config";
import type { SubcategoriaItem, RespuestaSubcategorias } from "../types/Subcategoria";

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.SUBCATEGORIAS;

export const fetchSubcategorias = async (signal?: AbortSignal): Promise<SubcategoriaItem[]> => {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Error al obtener subcategorías: ${response.status} ${response.statusText}`);
  }
  const jsonData: RespuestaSubcategorias = await response.json();
  return jsonData.data;
};
