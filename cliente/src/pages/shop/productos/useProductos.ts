import { useQuery } from "@tanstack/react-query";
import { fetchProductos } from "../../../services/productos.service";

export const useProductos = (idSubCategoria: number) => {
    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['productos', idSubCategoria],
        queryFn: ({ signal }) => fetchProductos(signal),
    })

    const productos = data ?? []
    const hasProductos =  productos.length > 0

    return {
        productos,
        cargando: isLoading,
        error: error ? error.message : null,
        hasProductos,
        refetch
    }

}