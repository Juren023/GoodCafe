import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createEvento, deleteEvento, fetchEventos, updateEvento } from "../../services/Eventos.service";


export const useEventos = () => {
    const queryClient = useQueryClient()

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['eventos'],
        queryFn: ({ signal }) => fetchEventos(signal)
    })

    const invalidar = () => queryClient.invalidateQueries({ queryKey: ["eventos"] })

    const crearMutation = useMutation({
        mutationFn: createEvento,
        onSuccess: invalidar
    })

    const actualizarMutation = useMutation({
        mutationFn: updateEvento,
        onSuccess: invalidar
    })

    const eleminarMutation = useMutation({
        mutationFn: deleteEvento,
        onSuccess: invalidar
    })

    const eventos = Array.isArray(data) ? data : []
    const hasEventos = eventos.length > 0

    return {
        eventos,
        cargando: isLoading,
        error: error ? error.message : null,
        hasEventos,
        refetch,
        crearEvento: crearMutation.mutateAsync,
        actualizarEvento: actualizarMutation.mutateAsync,
        eliminarEvento: eleminarMutation.mutateAsync,
        guardando: crearMutation.isPending || actualizarMutation.isPending 
    }
}