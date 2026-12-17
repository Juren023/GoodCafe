import { Link } from "react-router";
import type { ProductoItem } from "../../../types/Producto";
import type { SubcategoriaItem } from "../../../types/Subcategoria";

interface ProductosCategoriaProps {
    productos: ProductoItem[];
    subcategorias: SubcategoriaItem[];
    codigoSubcategoria: number | null;
    favorites: number[];
    addToCart: (id: number) => void;
}

export const ProductosCategoria = ({
    productos,
    codigoSubcategoria,
    favorites,
}: ProductosCategoriaProps) => {

    const productosFiltrados = codigoSubcategoria === null
        ? productos.filter((producto) => favorites.includes(producto.Id))
        : productos.filter((producto) => producto.IdSubCategoria === codigoSubcategoria);

    if (!productosFiltrados.length) {
        return (
            <p className="py-8 text-center text-gray-500">
                {codigoSubcategoria === null}
                {"No hay productos en esta subcategoría."}
            </p>
        );
    }

    return (
        <section className="grid py-4 grid-cols-1 gap-8 md:grid-cols-3">
            {productosFiltrados.map(({ Id, Nombre, Precio, Img, Rating, Stock }) => {
                return (
                    <article key={Id} className="group flex flex-col justify-between border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md">
                        <div className="relative w-full aspect-6/5 overflow-hidden bg-stone-100">

                            <Link to={`/productoDetalle/${Id}`}>
                                {Stock <= 0 && (
                                    <span className="absolute top-3 left-3 z-10 bg-stone-800 px-3 py-1 font-Cabin text-xs tracking-wider text-white uppercase">
                                        Agotado
                                    </span>
                                )}

                                {Rating === 5 && (
                                    <span className="absolute top-1 left-1 z-10 bg-cafe-gold px-3 py-1 font-Cabin text-xs tracking-wider text-white uppercase">
                                        Recomendado
                                    </span>
                                )}

                                <img className="h-full w-full object-cover"
                                    src={Img}
                                    alt={Nombre}
                                    loading="lazy" />
                            </Link>

                        </div>

                        <div className="flex flex-1 flex-col items-center justify-between px-6 py-8 text-center">
                            <h2 className="text-lg font-medium text-gray-800">
                                {Nombre}
                            </h2>
                            <div className="text-2xl text-cafe-gold" >
                                {Array.from({ length: 5 }).map((_, index) => {
                                    const promedio = Rating ?? 0;
                                    const estrellaLlena = index < promedio;
                                    return (
                                        <span key={index}>
                                            {estrellaLlena ? "★" : "☆"}
                                        </span>
                                    )
                                })}
                            </div>
                            <div className="my-4 font-Cabin text-base font-semibold text-gray-800">
                                S/ {Number(Precio).toFixed(2)}
                            </div>
                            <button
                                type="button"
                                disabled={Stock <= 0}
                                className="border-b 
                                        border-gray-400 
                                        pb-1 
                                        font-Cabin 
                                        text-xs 
                                        font-semibold 
                                        uppercase 
                                        tracking-[0.18em] 
                                        text-gray-600 
                                        transition-colors 
                                        hover:border-cafe-gold 
                                        hover:cursor-pointer 
                                        hover:text-cafe-gold
                                        disabled:cursor-not-allowed 
                                        disabled:text-gray-400 
                                        disabled:border-none" >
                                
                                {Stock > 0
                                    ? "Agregar al carrito"
                                    : "Sin stock"}
                            </button>
                        </div>
                    </article>
                );
            })}
        </section>
    );
};


