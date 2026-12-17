import { CONFIG } from "../config";
import type { EmpleadoItem, RespuestaEmpleados } from "../types/Empleado";

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.EMPLEADOS;

export const fetchEmpleados = async (signal?: AbortSignal): Promise<EmpleadoItem[]> => {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Error al obtener empleados: ${response.status} ${response.statusText}`);
  }
  const jsonData: RespuestaEmpleados = await response.json();
  return jsonData.data;
};
