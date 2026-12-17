import { CONFIG } from "../config";
import type { MarcasParams, RespuestaMarcas } from "../types/Marca";
const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.MARCAS


export const fetchMarcas = async (
    params: MarcasParams,
    signal?: AbortSignal
): Promise<RespuestaMarcas> => {
    const url = new URL(API_URL)
    url.searchParams.append("filasPagina", params.filasPagina.toString());
    url.searchParams.append("numeroPagina", params.numeroPagina.toString());
    url.searchParams.append("ordenarPor", params.ordenarPor.toString());
    url.searchParams.append("direccion", params.direccion.toString());

    if (params.buscar.trim() !== "") {
        url.searchParams.append("buscar", params.buscar.toString());
    }

    const response = await fetch(url, { signal });
    const jsonData: RespuestaMarcas = await response.json();
    if (!response.ok) {
        throw new Error(`Error al obtener marcas: ${response.status} ${response.statusText}`)
    }
    return jsonData
}