import { useQuery } from "@tanstack/react-query";
import { fetchEmpleados } from "../../services/empleados.service";

export const useEmpleados = () => useQuery({
  queryKey: ["empleados"],
  queryFn: ({ signal }) => fetchEmpleados(signal),
});
