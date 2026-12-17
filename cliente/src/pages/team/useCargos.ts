import { useQuery } from "@tanstack/react-query";
import { fetchCargos } from "../../services/cargos.service";

export const useCargos = () => useQuery({
  queryKey: ["cargos"],
  queryFn: ({ signal }) => fetchCargos(signal),
});
