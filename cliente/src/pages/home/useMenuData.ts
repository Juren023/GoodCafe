import { useQuery } from "@tanstack/react-query";
import { fetchProductos } from "../../services/productos.service";
import { fetchCategorias } from "../../services/categorias.service";
import { fetchSubcategorias } from "../../services/subcategorias.service";
const PRODUCTOS_QUERY_KEY = ["productos"];

export const useMenuData = () => {
  const productosQuery = useQuery({
    queryKey: PRODUCTOS_QUERY_KEY,
    queryFn: ({ signal }) => fetchProductos(signal),
  });

  const categoriasQuery = useQuery({
    queryKey: ["categorias"],
    queryFn: ({ signal }) => fetchCategorias(signal),
  });

  const subcategoriasQuery = useQuery({
    queryKey: ["subcategorias"],
    queryFn: ({ signal }) => fetchSubcategorias(signal),
  });

  return {
    productos: productosQuery.data ?? [],
    categorias: categoriasQuery.data ?? [],
    subcategorias: subcategoriasQuery.data ?? [],
    cargando:
      productosQuery.isPending ||
      categoriasQuery.isPending ||
      subcategoriasQuery.isPending,
    error:
      productosQuery.error ??
      categoriasQuery.error ??
      subcategoriasQuery.error,
    refetch: () => {
      void productosQuery.refetch();
      void categoriasQuery.refetch();
      void subcategoriasQuery.refetch();
    },
  };
};
