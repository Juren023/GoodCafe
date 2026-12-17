import { useEmpleados } from "./useEmpleados";
import { useCargos } from "./useCargos";

const imagenesEmpleados = import.meta.glob<{ default: string }>("../../assets/empleados/*.jpg", { eager: true });

const encontrarImagen = (fotoUrl?: string | null) => {
    if (!fotoUrl) return undefined;
    const nombre = fotoUrl.split(/[\\/]/).pop()?.toLowerCase();
    if (!nombre) return undefined;
    const archivo = Object.entries(imagenesEmpleados).find(([ruta]) => ruta.split(/[\\/]/).pop()?.toLowerCase() === nombre);
    return archivo?.[1].default;
};

export const TeamContent = () => {
    const empleadosQuery = useEmpleados();
    const cargosQuery = useCargos();
    const empleados = empleadosQuery.data ?? [];
    const cargos = cargosQuery.data ?? [];

    if (empleadosQuery.isPending || cargosQuery.isPending) {
        return <div className="w-full text-center py-16 text-amber-900 font-bold">Cargando equipo...</div>;
    }

    const error = empleadosQuery.error ?? cargosQuery.error;
    if (error) {
        return (
            <div className="w-full text-center py-16 text-red-700 font-bold">
                <p>No se pudo cargar la información del equipo.</p>
                <p className="mt-2 text-sm font-normal">{error.message}</p>
                <button type="button" onClick={() => { empleadosQuery.refetch(); cargosQuery.refetch(); }} className="mt-4 rounded-sm border border-amber-900 px-4 py-2 text-sm text-amber-900 transition-colors hover:bg-amber-900 hover:text-white">Reintentar</button>
            </div>
        );
    }

    return (
        <section className="container max-w-6xl mx-auto px-4 pt-20 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {empleados.map((empleado) => {

                    const cargo = cargos.find((item) => item.Id === Number(empleado.IdCargo));
                    const imagen = encontrarImagen(empleado.foto_url);

                    return (
                        <article key={empleado.Id} className="bg-white py-4">

                            {imagen && 
                                <img className="mx-auto mb-4 object-cover" loading="lazy"
                                    src={imagen} 
                                    alt={`${empleado.Nombre} ${empleado.Apellido}`} />}

                            <h3 className="font-semibold text-cafe-gold text-center">
                                {empleado.Nombre.toUpperCase()} {empleado.Apellido.toUpperCase()}
                            </h3>
                            {cargo
                                ? <p className="text-center mt-1">- {cargo.NombreCargo} -</p>
                                : <p className="text-gray-400 text-semibold text-center mt-1">Cargo no asignado</p>}
                        </article>
                    );
                })}
            </div>
        </section>
    );
};
