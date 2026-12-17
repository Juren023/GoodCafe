import { useQuery } from "@tanstack/react-query";
import { fetchProductosById } from "../../../services/productos.service";

export const useProductoDetalle = (idproducto: number) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["producto", idproducto],
    queryFn: ({ signal }) => fetchProductosById(idproducto, signal),
    enabled: Number.isInteger(idproducto) && idproducto > 0,
  });

  const producto = data?.[0] ?? null;

  return {
    producto,
    cargando: isLoading,
    error: error ? error.message : null,
    refetch,
  };
};