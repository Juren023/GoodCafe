import { CONFIG } from "../config";
import type { Evento, EventoInput, RespuestaEvento, RespuestaEventos } from "../types/Evento";

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.EVENTOS

export const fetchEventos = async (signal?: AbortSignal): Promise<Evento[]> => {
    const response = await fetch(API_URL, { signal })
    const jsonData: RespuestaEventos = await response.json()
    if (!response.ok) {
        throw new Error(`Error al obtener eventos: ${response.status} ${response.status}`)
    }
    return jsonData.data
}

export const createEvento = async (data: EventoInput): Promise<Evento> => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })

    const jsonData: RespuestaEvento = await response.json()
    if (!response.ok) {
        throw new Error(`Error al crear el evento: ${response.status} ${response.status}`)
    }
    return jsonData.data
}

export const updateEvento = async ({ idEvento, data }: { idEvento: number; data: EventoInput }): Promise<Evento> => {
    const response = await fetch(`${API_URL}/${idEvento}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })

    const jsonData: RespuestaEvento = await response.json()
    if (!response.ok) {
        throw new Error(`Error al actualizar el evento: ${response.status} ${response.status}`)
    }
    return jsonData.data
}

export const deleteEvento = async (idEvento: number): Promise<void> => {
    const response = await fetch(`${API_URL}/${idEvento}`, {
        method: "DELETE"
    })

    if (!response.ok) {
        throw new Error(`Error al eleminar el evento: ${response.status} ${response.status}`)
    }
}