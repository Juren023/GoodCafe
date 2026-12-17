import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { fetchMarcas } from "../../services/marcas.service"
import { useState } from "react"
import type { MarcasParams } from "../../types/Marca"

export const useMarcas = () => {

    const [params, setParams] = useState<MarcasParams>({
        filasPagina: 10,
        numeroPagina: 1,
        ordenarPor: "Id",
        direccion: "ASC",
        buscar: "",
    })

    const query = useQuery({
        queryKey: ['Marcas', params],
        queryFn: ({ signal }) => fetchMarcas(params, signal),
        placeholderData: keepPreviousData
    })

    const cambiarPagina = (numeroPagina: number) =>
        setParams(prev => ({ ...prev, numeroPagina }))

    const actualizar = (cambios: Partial<MarcasParams>) =>
        setParams(prev => ({ ...prev, numeroPagina: 1, ...cambios }))

    const ordenar = (columna: string) =>
        actualizar({
            ordenarPor: columna,
            direccion: params.ordenarPor === columna && params.direccion === "ASC" ? "DESC" : "ASC"
        })

    return {
        ...query,
        params,
        actualizar,
        cambiarPagina,
        ordenar,
    }
}