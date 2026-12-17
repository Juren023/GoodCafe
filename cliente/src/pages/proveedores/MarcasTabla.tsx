import { MarcasFiltros } from "./MarcasFiltros"
import { MarcasPaginacion } from "./MarcasPaginacion"
import { useMarcas } from "./useMarcas"

const COLUMNAS = [
    { key: "Id", label: "Codigo" },
    { key: "Nombre", label: "Nombre" },
    { key: "Pais", label: "Pais" },
    { key: "Sede", label: "Sede" },
    { key: "Fundador", label: "Fundador" },
    { key: "Creacion", label: "Creacion" },
    { key: "Sectores", label: "Sectores" },
    { key: "Lema", label: "Lema" },
    { key: "Ceo", label: "CEO" },
] as const

export const MarcasTabla = () => {
    const { data, isPending, isError, error, refetch,
        params, actualizar, cambiarPagina, ordenar } = useMarcas()

    if (isPending) return <p className="w-7xl mx-auto py-7 text-lg">Cargando...</p>

    if (isError) {
        return (
            <div className="border border-gray-200 bg-white p-6 text-center">
                <p className="font-Cabin text-xl font-bold uppercase text-text-main">
                    Ocurrio un error
                </p>
                <p className="mt-2 font-raleway text-sm text-gray-500">
                    {error.message}
                </p>
                <button
                    onClick={() => refetch()}
                    className="mt-5 bg-cafe-gold px-5 py-2.5 font-Cabin text-sm font-bold uppercase tracking-wide text-text-main transition-colors hover:bg-[#bd8d5b]">
                    Reintentar
                </button>
            </div>
        )
    }

    const Marcas = data.data
    if (!Marcas || Marcas.length === 0) {
        return (
            <section className="w-7xl mx-auto my-10">

                <MarcasFiltros
                    filasPagina={params.filasPagina}
                    onFilas={(filasPagina) => actualizar({ filasPagina })}
                    buscar={params.buscar}
                    onBuscar={(buscar) => actualizar({ buscar })}
                />

                <p className="py-12 text-center font-Cabin text-lg uppercase tracking-wide text-gray-500">
                    No hay marcas registradas
                </p>

            </section>
        )
    }

    return (
        <section className="w-7xl mx-auto my-10">

            <MarcasFiltros
                filasPagina={params.filasPagina}
                onFilas={(filasPagina) => actualizar({ filasPagina })}
                buscar={params.buscar}
                
                onBuscar={(buscar) => actualizar({ buscar })}
            />

            <div className="my-2 w-8xl overflow-x-auto border border-gray-200 bg-white">
                <table className="w-full min-w-250 border-collapse text-left">
                    <thead className="bg-[#F8F6F3]">
                        <tr className="border-b border-gray-200">
                            {COLUMNAS.map(({ key, label }) => (
                                <th className="px-5 py-4 font-Cabin text-xs font-bold uppercase tracking-wider text-gray-500"
                                    onClick={() => ordenar(key)}
                                    key={key}>{label}
                                    {params.ordenarPor == key && (params.direccion === "ASC" ? "🔼" : "🔽")}

                                </th>
                            ))}

                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {Marcas.map(marca => (
                            <tr key={marca.Id} className="transition-colors hover:bg-[#FBF8F4]">
                                {COLUMNAS.map(({ key }) => (
                                    <td key={key} className=" px-5 py-4 font-raleway text-sm text-gray-600">{marca[key]}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <MarcasPaginacion paginacion={data.paginacion} onCambiar={cambiarPagina} />
        </section>
    )
}
