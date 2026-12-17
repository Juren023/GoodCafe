import { useQuery } from "@tanstack/react-query";
import { fetchCategorias } from "../../services/categorias.service";

export const useCategorias = () => useQuery({
  queryKey: ["categorias"],
  queryFn: ({ signal }) => fetchCategorias(signal),
});
