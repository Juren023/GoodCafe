import { useEffect, useState } from "react";
import { useMenuData } from "./useMenuData";

export const MenuSeccion = () => {
    const [categoriaActiva, setCategoriaActiva] = useState<number | null>(null);
    const { productos, categorias, subcategorias, cargando, error, refetch } = useMenuData();

    useEffect(() => {
        if (!categorias.length) return;
        if (categoriaActiva === null || !categorias.some((categoria) => categoria.Id === categoriaActiva)) {
            const bebidas = categorias.find((categoria) => categoria.Nombre.trim().toLowerCase() === "bebidas");
            setCategoriaActiva(bebidas?.Id ?? categorias[0].Id);
        }
    }, [categorias, categoriaActiva]);

    const subcategoriasCategoria = subcategorias.filter((subcategoria) => subcategoria.IdCategoria === categoriaActiva);
    const idsSubcategorias = new Set(subcategoriasCategoria.map((subcategoria) => subcategoria.Id));
    const productosFiltrados = productos
        .filter((producto) => idsSubcategorias.has(producto.IdSubCategoria))
        .slice(0, 6);

    if (cargando) return <div className="w-full text-center py-16 text-amber-900 font-bold">Cargando menú...</div>;
    if (error) {
        return (
            <div className="w-full text-center py-16 text-red-700 font-bold">
                <p>No se pudo cargar el menú.</p>
                <p className="mt-2 text-sm font-normal">{error.message}</p>
                <button type="button" onClick={refetch} className="mt-4 rounded border border-amber-900 px-4 py-2 text-amber-900">Reintentar</button>
            </div>
        );
    }

    return (
        <section className="w-full max-w-6xl mx-auto py-30 px-4 bg-white text-gray-800 font-raleway">
            <div className="flex flex-wrap justify-center gap-6 md:gap-8 pb-4 mb-12">
                {categorias.map((categoria) => (
                    <button key={categoria.Id} type="button" onClick={() => setCategoriaActiva(categoria.Id)} className={`text-sm tracking-widest uppercase font-semibold transition-all duration-300 pb-2 relative font-raleway ${categoriaActiva === categoria.Id ? "text-amber-900 border-b-2 border-amber-900" : "text-amber-700/60 hover:text-amber-900"}`}>
                        {categoria.Nombre}
                    </button>
                ))}
            </div>
            {productosFiltrados.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No hay productos en esta categoría.</p>
            ) : (
                <table className="w-full border-collapse min-h-10">
                    <tbody>
                        <tr className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                            {productosFiltrados.map((producto) => (
                                <td key={producto.Id} className="block p-0">
                                    <div className="p-4 flex flex-col gap-5">
                                        <div className="flex items-baseline justify-between w-full">
                                            <span className="text-gray-900 font-semibold text-sm tracking-wide uppercase pr-2">{producto.Nombre}</span>
                                            <div className="grow border-b border-dotted border-gray-300 mx-2" />
                                            <span className="text-gray-900 text-sm font-semibold">${Number(producto.Precio).toFixed(2)}</span>
                                        </div>
                                        <p className="text-gray-500 lowercase leading-8 tracking-wider">{producto.Descripcion}</p>
                                    </div>
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            )}
        </section>
    );
};