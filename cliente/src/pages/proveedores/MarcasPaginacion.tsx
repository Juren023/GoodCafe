import type { Paginacion } from "../../types/Marca"

interface Props {
    paginacion: Paginacion;
    onCambiar: (pagina: number) => void
}

const btnClass = "rounded-xl bg-cafe-gold px-4 py-2 text-background font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed enabled:hover:bg-secondary transition-colors"

export const MarcasPaginacion = ({ paginacion: { numero_pagina, total_paginas, total_filas },
    onCambiar }: Props) => {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm ">
            <span>
                Pagina <strong> {numero_pagina} </strong> de{" "}
                <strong> {total_paginas || 1} </strong> ({total_filas} registros)
            </span>

            <div className="flex items-center gap-2">
                <button onClick={() => onCambiar(numero_pagina - 1)} disabled={numero_pagina <= 1} className={btnClass}>
                    Anterior
                </button>
                <button onClick={() => onCambiar(numero_pagina + 1)} disabled={numero_pagina >= total_paginas} className={btnClass}>
                    Siguiente
                </button>
            </div>
        </div>

    )
}
