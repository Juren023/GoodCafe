interface Props {
    filasPagina: number;
    onFilas: (filas: number) => void;
    buscar: string;
    onBuscar: (valor: string) => void;
}

export const MarcasFiltros = ({ filasPagina, onFilas, buscar, onBuscar }: Props) => {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4">
            <input type="text" 
                value={buscar}
                onChange={(e) => onBuscar(e.target.value)}
                placeholder="Buscar marca, pais, sede, CEO ..."
                className="w-full max-w-sm border border-cafe-gold px-4 py-2" 
            />

            <div className="flex items-center gap-2 text-sm text-gray-400">
                <label htmlFor="filasPagina">Mostrar</label>
                <select id="filasPagina"
                    value={filasPagina}
                    onChange={(e) => onFilas(Number(e.target.value))}
                    className="rounded-xl border text-black border-cafe-gold bg-cafe-gold px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-100">
                    {[5, 10, 20, 50].map(n => <option key={n}>{n}</option>)}
                </select>
            </div>
        </div>
    )
}
