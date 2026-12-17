import { CONFIG } from "../config";
import type { CargoItem, RespuestaCargos } from "../types/Cargo";

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.CARGOS;

export const fetchCargos = async (signal?: AbortSignal): Promise<CargoItem[]> => {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Error al obtener cargos: ${response.status} ${response.statusText}`);
  }
  const jsonData: RespuestaCargos = await response.json();
  return jsonData.data;
};
