import { useState } from "react";
import { ProductosCategoria } from "./productos";
import { useSubcategorias } from "./useSubcategorias";
import { useProductos } from "./productos/useProductos";

export const ShopContent = () => {
    const [subcategoriaSeleccionada, setSubcategoriaSeleccionada] = useState<number | null>(null);
    const subcategoriasQuery = useSubcategorias();

    const subcategorias = subcategoriasQuery.data ?? [];
    const subcategoriaActiva = subcategoriaSeleccionada ?? subcategorias[0]?.Id ?? 0;
    const productosQuery = useProductos(subcategoriaActiva);
    const productos = productosQuery.productos;

    if (subcategoriasQuery.isPending || productosQuery.cargando) {
        return <div className="min-h-100 flex items-center justify-center"><p className="py-12 text-center">Cargando tienda...</p></div>;
    }

    const error = subcategoriasQuery.error ?? productosQuery.error;
    if (error) {

        const mensajeError = typeof error === "string" ? error : error.message;

        return (
            <div className="flex min-h-40 flex-col justify-center rounded-2xl bg-red-50 p-5 text-red-700">
                <p className="font-semibold">No se pudo cargar la tienda.</p>
                <p className="text-sm">{mensajeError}</p>

                <button
                    className="mt-3 w-fit rounded-lg bg-red-600 px-4 py-2 text-sm text-white transition-colors duration-200 hover:bg-red-700"
                    type="button"
                    onClick={() => {
                        subcategoriasQuery.refetch();
                        productosQuery.refetch();
                    }}
                >
                    Reintentar
                </button>
            </div>
        );
    }

    if (!subcategorias.length) return <p>No hay categorías registradas.</p>;

    return (
        <section className="mx-auto w-full min-h-40 max-w-6xl bg-white px-4 py-20 font-raleway text-gray-800">

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-3">
                    {subcategorias.map((subcategoria) => (
                        <button
                            key={subcategoria.Id}
                            type="button"
                            onClick={() => setSubcategoriaSeleccionada(subcategoria.Id)}
                            className={`border p-2 text-sm uppercase tracking-wider ${subcategoria.Id === subcategoriaActiva
                                    ? "border-cafe-gold text-cafe-gold"
                                    : "border-transparent text-gray-500 hover:text-cafe-gold"
                                }`} >
                            {`${subcategoria.Nombre}`}
                        </button>
                    ))}
                </div>
            </div>

            {subcategoriaActiva !== null ? (
                <ProductosCategoria
                    productos={productos}
                    subcategorias={subcategorias}
                    codigoSubcategoria={subcategoriaActiva}
                    favorites={[]}
                    addToCart={() => { }} />
            ) : (
                <p>No hay productos registrados.</p>
            )}
        </section>
    );
};