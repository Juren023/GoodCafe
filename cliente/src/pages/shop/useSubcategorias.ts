import { useQuery } from "@tanstack/react-query";
import { fetchSubcategorias } from "../../services/subcategorias.service";

export const useSubcategorias = () => useQuery({
  queryKey: ["subcategorias"],
  queryFn: ({ signal }) => fetchSubcategorias(signal),
});
