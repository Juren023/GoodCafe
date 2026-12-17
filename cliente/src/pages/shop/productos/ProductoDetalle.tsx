import { useState } from "react"
import { Link, useParams } from "react-router"
import { useProductoDetalle } from "./useProductoDetalle"

export const ProductoDetalle = () => {
    const { idproducto } = useParams<{ idproducto: string }>()
    const id = Number(idproducto)
    const [cantidad, setCantidad] = useState(1)

    const { producto, cargando, error, refetch } = useProductoDetalle(id)

    if (cargando) {
        return <p className="w-7xl mx-auto py-12 min-h-40 text-center text-gray-600">Cargando...</p>
    }

    if (error) {
        return (
            <div className="mx-auto min-h-40 my-10 max-w-xl rounded-2xl bg-red-50 p-5 text-red-700">
                <p className="font-semibold">Ocurrió un error</p>
                <p className="text-sm">{error}</p>
                <button className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
                    type="button"
                    onClick={() => refetch()} >
                    Reintentar
                </button>
            </div>
        )
    }

    if (!producto) {
        return <p className="py-12 text-center text-gray-600">No hay un producto registrado</p>
    }

    const estrellasLlenas = Math.max(0, Math.min(5, Math.round(Number(producto.Rating) || 0)))
    const maxStock = Math.max(1, Number(producto.Stock) || 1)

    const disminuir = () => setCantidad((prev) => Math.max(1, prev - 1))
    const aumentar = () => setCantidad((prev) => Math.min(maxStock, prev + 1))

    return (
        <>
            <section className="mx-auto min-h-40 max-w-6xl px-4 py-9">
                <div className="my-10 py-20 grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-5 border-b-2 border-b-gray-200">

                    <div className="md:col-span-6">
                        <div className="relative aspect-square w-full overflow-hidden border border-stone-200/70 bg-stone-50">
                            {producto.Stock <= 0 && (
                                <span className="absolute top-3 left-3 z-10 bg-stone-800 px-3 py-1 font-Cabin text-xs tracking-wider text-white uppercase">
                                    Agotado
                                </span>
                            )}

                            {producto.Rating === 5 && (
                                <span className="absolute top-1 left-1 z-10 bg-cafe-gold px-3 py-1 font-Cabin text-xs tracking-wider text-white uppercase">
                                    Recomendado
                                </span>
                            )}

                            <a href={producto.Img} target="_blank" rel="noopener noreferrer">
                                <img className="h-full w-full object-cover transition-all duration-400 hover:brightness-50 hover:scale-105 "
                                    src={producto.Img}
                                    alt={producto.Nombre}
                                    loading="lazy" />
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col items-center px-10 md:col-span-6 md:pt-2">
                        <div className="font-Cabin text-2xl">
                            ${Number(producto.Precio).toFixed(2)}
                        </div>

                        <h1 className="mt-2 font-Cabin text-center text-4xl font-medium tracking-tight text-stone-900">
                            {producto.Nombre}
                        </h1>

                        <div className="mt-3 flex flex-col items-center gap-2">
                            <div className="flex items-center gap-0.5 text-2xl text-cafe-gold" aria-label={`Calificación ${estrellasLlenas} de 5`}>

                                {Array.from({ length: 5 }).map((_, index) => {
                                    const promedio = producto.Rating ?? 0;
                                    const estrellaLlena = index < promedio;
                                    return (
                                        <span key={index}>
                                            {estrellaLlena ? "★" : "☆"}
                                        </span>
                                    )
                                })}

                            </div>
                            <span className="text-md font-bold text-cafe-gold transition-all duration-400 hover:text-gray-700">
                                <Link to={""}> (Valoraciones {producto.Valoraciones ?? 0}{" "})</Link>
                            </span>
                        </div>

                        <p className="mt-5 text-md text-center leading-relaxed text-stone-600">
                            {producto.Descripcion}
                        </p>

                        <div className="my-6 flex items-center gap-3 text-stone-300">
                            <span className="h-px flex-1 bg-stone-200" />
                            <span className=" text-cafe-gold">
                                <img className="w-13" src="/public/decorativos/separador-decorativo-dark.png" alt="decorativo" />
                            </span>
                            <span className="h-px flex-1 bg-stone-200" />
                        </div>

                        <div className="flex max-w-sm flex-col gap-3">
                            <div className="flex h-11 items-center justify-between border border-stone-300 bg-white px-3">
                                <button
                                    type="button"
                                    onClick={disminuir}
                                    disabled={cantidad <= 1}
                                    className="px-2 text-stone-600 transition-colors hover:text-stone-950 disabled:opacity-30"
                                    aria-label="Disminuir cantidad" >
                                    −
                                </button>
                                <span className="font-Cabin text-sm font-medium text-stone-800">
                                    {cantidad}
                                </span>
                                <button
                                    type="button"
                                    onClick={aumentar}
                                    disabled={cantidad >= maxStock || producto.Stock <= 0}
                                    className="px-2 text-stone-600 transition-colors hover:text-stone-950 disabled:opacity-30"
                                    aria-label="Aumentar cantidad" >
                                    +
                                </button>
                            </div>

                            <button
                                type="button"
                                disabled={producto.Stock <= 0}
                                className="h-12 w-70 bg-stone-900 font-Cabin text-xs font-semibold tracking-[0.2em] text-white uppercase transition-all duration-400 hover:bg-cafe-gold disabled:cursor-not-allowed disabled:bg-stone-300 " >
                                {producto.Stock > 0 ? "Agregar al carrito" : "Sin stock"}
                            </button>
                        </div>

                        <div className="mt-8 space-y-1.5 border-t text-center border-stone-100 pt-5 text-xs text-stone-500">
                            <p>
                                <span className="font-medium text-stone-700">Subcategoría ID:</span>{" "}
                                <span className="text-cafe-gold"> <Link to={"/shop"}>#{producto.IdSubCategoria}</Link></span>
                            </p>
                            <p>
                                <span className="font-medium text-stone-700">Disponibilidad:</span>{" "}
                                <span>{producto.Stock} unidades</span>
                            </p>
                        </div>
                    </div>

                </div>

                <div className=" flex flex-col gap-5 my-10 py-16 px-4 text-center max-w-2xl mx-auto">
                    <div className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest  mb-4 ">
                        <Link to={""} className="text-cafe-gold">
                            Descripcion
                        </Link>
                        <Link to={""} className="hover:text-cafe-gold transition-all duration-400">
                            Información Adicional
                        </Link>
                        <Link to={""} className="hover:text-cafe-gold transition-all duration-400">
                            Valoraciones ({producto.Valoraciones ?? 0})
                        </Link>
                    </div>
                    <p className="text-base md:text-lg leading-10 text-stone-500 font-normal ">
                        {producto.Detalle}
                    </p>
                </div>
            </section>
        </>
    )
}