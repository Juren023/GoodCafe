import { useState, type SubmitEvent } from "react"
import type { Evento, EventoInput } from "../../types/Evento"
import { useEventos } from "./useEventos"


const VACIO: EventoInput = { Nombre: "", Descripcion: "", Informacion: "", Fecha: "", HoraInicio: "", CupoMaximo: 20, Activo: true };

export const EventosContent = () => {
    const { eventos, cargando, error, refetch, crearEvento, actualizarEvento, eliminarEvento, guardando } = useEventos()
    const [form, setForm] = useState<EventoInput>(VACIO)
    const [editId, setEditId] = useState<number | null>(null)

    if (cargando) {
        return <p className="w-7xl mx-auto my-10">Cargando...</p>
    }
    if (error) {
        return (
            <div className="border border-gray-200 bg-white p-6 text-center">
                <p className="text-xl font-bold uppercase text-text-main"> Ocurrio un error </p>
                <p className="mt-2 font-raleway text-sm text-gray-500">
                    {error}
                </p>
                <button
                    onClick={() => refetch()}
                    className="mt-5 bg-cafe-gold px-5 py-2.5 font-Cabin text-sm font-bold uppercase tracking-wide text-text-main transition-colors hover:bg-[#bd8d5b]">
                    Reintentar
                </button>
            </div>
        )
    }

    if (!eventos || eventos.length === 0) {
        return <p>No hay eventos registrados</p>
    }

    const reset = () => {
        setEditId(null)
        setForm(VACIO)
    }


    const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (editId !== null) {
            await actualizarEvento({ idEvento: editId, data: form })
        } else {
            await crearEvento(form)
        }

        reset()
    }

    const onEdit = ({
        Id,
        Nombre,
        Descripcion,
        Informacion,
        Fecha,
        HoraInicio,
        CupoMaximo,
        Activo
    }: Evento) => {
        setEditId(Id)

        setForm({
            Nombre,
            Descripcion,
            Informacion,
            Fecha,
            HoraInicio,
            CupoMaximo,
            Activo
        })

    }

    return (
        <section className="w-7xl mx-auto my-20">

            <form
                onSubmit={onSubmit}
                className="w-3xl relative mx-auto my-10 overflow-hidden border border-stone-200 bg-white shadow-[0_12px_40px_rgba(33,33,33,0.06)] "
            >
                <div className="relative overflow-hidden bg-text-main px-6 py-7 sm:px-9 sm:py-8">
                    <div className="pointer-events-none absolute -right-5 -top-12 select-none font-Cabin text-[160px] font-bold leading-none text-white/[0.035]">
                        GC
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
                        <div>
                            <div className="mb-3 flex items-center gap-3">
                                <span className="h-px w-8 bg-cafe-gold" />
                                <span className="font-Cabin text-[10px] font-bold uppercase tracking-[0.3em] text-cafe-gold">
                                    GoodCafe Experiences
                                </span>
                            </div>

                            <h2 className="font-Cabin text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                                {editId ? "Editar evento" : "Crear nuevo evento"}
                            </h2>

                            <p className="mt-2 max-w-lg font-raleway text-xs leading-6 text-white/55 sm:text-sm">
                                {editId
                                    ? "Actualiza los detalles y la información de esta experiencia."
                                    : "Completa los detalles para incorporar una nueva experiencia a GoodCafe."}
                            </p>
                        </div>

                        <div className="flex h-14 w-14 items-center justify-center border border-white/15 text-cafe-gold">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
                                <rect x="3" y="4" width="18" height="17" rx="1" />
                                <path d="M16 2v4M8 2v4M3 10h18M8 14h3M8 17h7" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="space-y-9 px-6 py-8 sm:px-9 sm:py-10">

                    <section>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="font-Cabin text-xs font-bold text-cafe-gold">01</span>
                            <h3 className="font-Cabin text-xs font-bold uppercase tracking-[0.2em] text-text-main">
                                Información general
                            </h3>
                            <div className="h-px flex-1 bg-stone-200" />
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <label className="flex min-w-0 flex-col gap-2">
                                <span className="font-Cabin text-[11px] font-bold uppercase tracking-[0.13em] text-stone-500">
                                    Nombre del evento <span className="text-cafe-gold">*</span>
                                </span>
                                <input
                                    type="text"
                                    value={form.Nombre}
                                    placeholder="Ej. Cata de café especial"
                                    onChange={(e) => setForm({ ...form, Nombre: e.target.value })}
                                    required
                                    className="w-full border border-stone-200 bg-[#FCFBF9] px-4 py-3.5 font-raleway text-sm text-text-main outline-none transition-all duration-300 placeholder:text-stone-400 hover:border-cafe-gold/60 focus:border-cafe-gold focus:bg-white focus:ring-2 focus:ring-cafe-gold/10"
                                />
                            </label>

                            <label className="flex min-w-0 flex-col gap-2">
                                <span className="font-Cabin text-[11px] font-bold uppercase tracking-[0.13em] text-stone-500">
                                    Descripción
                                </span>
                                <input
                                    type="text"
                                    value={form.Descripcion}
                                    placeholder="Describe brevemente la experiencia"
                                    onChange={(e) => setForm({ ...form, Descripcion: e.target.value })}
                                    className="w-full border border-stone-200 bg-[#FCFBF9] px-4 py-3.5 font-raleway text-sm text-text-main outline-none transition-all duration-300 placeholder:text-stone-400 hover:border-cafe-gold/60 focus:border-cafe-gold focus:bg-white focus:ring-2 focus:ring-cafe-gold/10"
                                />
                            </label>

                            <label className="flex min-w-0 flex-col gap-2 sm:col-span-2">
                                <span className="font-Cabin text-[11px] font-bold uppercase tracking-[0.13em] text-stone-500">
                                    Información adicional
                                </span>
                                <textarea
                                    value={form.Informacion}
                                    placeholder="Agrega detalles adicionales sobre el evento..."
                                    onChange={(e) => setForm({ ...form, Informacion: e.target.value })}
                                    rows={3}
                                    className="w-full resize-y border border-stone-200 bg-[#FCFBF9] px-4 py-3.5 font-raleway text-sm leading-6 text-text-main outline-none transition-all duration-300 placeholder:text-stone-400 hover:border-cafe-gold/60 focus:border-cafe-gold focus:bg-white focus:ring-2 focus:ring-cafe-gold/10"
                                />
                            </label>
                        </div>
                    </section>

                    <section>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="font-Cabin text-xs font-bold text-cafe-gold">02</span>
                            <h3 className="font-Cabin text-xs font-bold uppercase tracking-[0.2em] text-text-main">
                                Fecha y capacidad
                            </h3>
                            <div className="h-px flex-1 bg-stone-200" />
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            <label className="flex min-w-0 flex-col gap-2">
                                <span className="font-Cabin text-[11px] font-bold uppercase tracking-[0.13em] text-stone-500">
                                    Fecha del evento
                                </span>
                                <input
                                    type="date"
                                    value={form.Fecha}
                                    onChange={(e) => setForm({ ...form, Fecha: e.target.value })}
                                    className="w-full min-w-0 border border-stone-200 bg-[#FCFBF9] px-4 py-3.5 font-raleway text-sm text-text-main outline-none transition-all duration-300 hover:border-cafe-gold/60 focus:border-cafe-gold focus:bg-white focus:ring-2 focus:ring-cafe-gold/10"
                                />
                            </label>

                            <label className="flex min-w-0 flex-col gap-2">
                                <span className="font-Cabin text-[11px] font-bold uppercase tracking-[0.13em] text-stone-500">
                                    Hora de inicio
                                </span>
                                <input
                                    type="time"
                                    value={form.HoraInicio}
                                    onChange={(e) => setForm({ ...form, HoraInicio: e.target.value })}
                                    className="w-full min-w-0 border border-stone-200 bg-[#FCFBF9] px-4 py-3.5 font-raleway text-sm text-text-main outline-none transition-all duration-300 hover:border-cafe-gold/60 focus:border-cafe-gold focus:bg-white focus:ring-2 focus:ring-cafe-gold/10"
                                />
                            </label>

                            <label className="flex min-w-0 flex-col gap-2">
                                <span className="font-Cabin text-[11px] font-bold uppercase tracking-[0.13em] text-stone-500">
                                    Cupo máximo
                                </span>
                                <input
                                    type="number"
                                    min="1"
                                    value={form.CupoMaximo}
                                    placeholder="Ej. 20"
                                    onChange={(e) => setForm({ ...form, CupoMaximo: Number(e.target.value) })}
                                    className="w-full min-w-0 border border-stone-200 bg-[#FCFBF9] px-4 py-3.5 font-raleway text-sm text-text-main outline-none transition-all duration-300 placeholder:text-stone-400 hover:border-cafe-gold/60 focus:border-cafe-gold focus:bg-white focus:ring-2 focus:ring-cafe-gold/10"
                                />
                            </label>
                        </div>
                    </section>

                    <section>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="font-Cabin text-xs font-bold text-cafe-gold">03</span>
                            <h3 className="font-Cabin text-xs font-bold uppercase tracking-[0.2em] text-text-main">
                                Publicación
                            </h3>
                            <div className="h-px flex-1 bg-stone-200" />
                        </div>

                        <label className="flex cursor-pointer items-center justify-between gap-4 border border-stone-200 bg-[#FCFBF9] p-5 transition-all duration-300 hover:border-cafe-gold/60 hover:bg-white sm:px-6">
                            <div className="flex items-center gap-4">
                                <div className={`flex h-11 w-11 shrink-0 items-center justify-center ${form.Activo ? "bg-emerald-50 text-emerald-700" : "bg-stone-100 text-stone-500"
                                    }`}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                                        <path d="M12 3v9" />
                                        <path d="M7.05 5.05a7 7 0 1 0 9.9 0" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-Cabin text-sm font-bold uppercase tracking-wide text-text-main">
                                        Estado del evento
                                    </p>
                                    <p className="mt-1 font-raleway text-xs text-stone-500">
                                        {form.Activo
                                            ? "El evento está activo y publicado."
                                            : "El evento está inactivo y no está publicado."}
                                    </p>
                                </div>
                            </div>

                            <input
                                type="checkbox"
                                checked={form.Activo}
                                onChange={(e) => setForm({ ...form, Activo: e.target.checked })}
                                className="peer sr-only"
                            />

                            <span className="relative h-6 w-11 shrink-0 rounded-full bg-stone-300 transition-colors duration-300 peer-checked:bg-cafe-gold after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:duration-300 peer-checked:after:translate-x-5 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-cafe-gold peer-focus-visible:ring-offset-2" />
                        </label>
                    </section>

                    <div className="flex flex-col-reverse gap-3 border-t border-stone-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <p className="font-raleway text-[11px] text-stone-400">
                            <span className="text-cafe-gold">*</span> Campos obligatorios
                        </p>

                        <button
                            disabled={guardando}
                            type="submit"
                            className="group flex w-full items-center justify-center gap-3 bg-cafe-gold px-8 py-4 font-Cabin text-xs font-bold uppercase tracking-[0.2em] text-text-main transition-all duration-300 hover:bg-[#bd8d5b] hover:shadow-[0_8px_24px_rgba(211,164,113,0.25)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-52"
                        >
                            <span>
                                {guardando
                                    ? "Guardando..."
                                    : editId
                                        ? "Actualizar evento"
                                        : "Crear evento"}
                            </span>

                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1">
                                {editId
                                    ? <path d="M5 12h14M13 6l6 6-6 6" />
                                    : <path d="M12 5v14M5 12h14" />
                                }
                            </svg>
                        </button>

                        {editId && <button type="button" onClick={reset}
                            className="group flex w-full items-center justify-center gap-3 bg-cafe-gold px-8 py-4 font-Cabin text-xs font-bold uppercase tracking-[0.2em] text-text-main transition-all duration-300 hover:bg-[#bd8d5b] hover:shadow-[0_8px_24px_rgba(211,164,113,0.25)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-52">
                            cancelar
                        </button>}
                    </div>
                </div>

                <div className="h-1 w-full bg-cafe-gold" />
            </form>


            <div className="flex w-full flex-col gap-7">
                {eventos.map((evento) => (
                    <article
                        key={evento.Id}
                        className="group relative w-full overflow-hidden border border-stone-200 bg-white transition-all duration-500 hover:border-cafe-gold hover:shadow-[0_24px_60px_rgba(33,33,33,0.12)]"
                    >
                        <div className="relative overflow-hidden bg-text-main px-6 py-7 text-white sm:px-9 sm:py-9">
                            <div className="pointer-events-none absolute -right-5 -top-12 select-none font-Cabin text-[190px] font-bold leading-none text-white/[0.035] transition-transform duration-700 group-hover:-translate-x-5">
                                {String(evento.Id).padStart(2, "0")}
                            </div>

                            <div className="relative z-10 flex flex-wrap items-start justify-between gap-5">
                                <div>
                                    <div className="mb-5 flex items-center gap-3">
                                        <span className="h-px w-9 bg-cafe-gold" />
                                        <span className="font-Cabin text-[11px] font-bold uppercase tracking-[0.3em] text-cafe-gold">
                                            GoodCafe Experiences
                                        </span>
                                    </div>

                                    <p className="mb-2 font-raleway text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                                        Experiencia exclusiva · Evento {String(evento.Id).padStart(3, "0")}
                                    </p>

                                    <h3 className="max-w-2xl font-Cabin text-3xl font-bold uppercase leading-[1.05] tracking-wide text-white sm:text-4xl lg:text-5xl">
                                        {evento.Nombre}
                                    </h3>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className={`inline-flex items-center gap-2 border px-3 py-2 font-Cabin text-[10px] font-bold uppercase tracking-[0.16em] ${evento.Activo
                                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                                        : "border-white/15 bg-white/5 text-white/50"
                                        }`}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${evento.Activo ? "bg-emerald-400" : "bg-white/40"
                                            }`} />
                                        {evento.Activo ? "Publicado" : "Inactivo"}
                                    </span>

                                    <button
                                        onClick={() => onEdit(evento)}
                                        aria-label={`Editar ${evento.Nombre}`}
                                        title="Editar evento"
                                        className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition-all duration-300 hover:border-cafe-gold hover:bg-cafe-gold hover:text-text-main"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-17px w-17px">
                                            <path d="M12 20h9" />
                                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                                        </svg>
                                    </button>

                                    <button
                                        onClick={() => confirm("¿Eliminar este evento?") && eliminarEvento(evento.Id)}
                                        aria-label={`Eliminar ${evento.Nombre}`}
                                        title="Eliminar evento"
                                        className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/60 transition-all duration-300 hover:border-red-400/50 hover:bg-red-500/15 hover:text-red-300"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-17px w-17px">
                                            <path d="M3 6h18" />
                                            <path d="M8 6V4h8v2" />
                                            <path d="m19 6-1 14H6L5 6" />
                                            <path d="M10 11v5M14 11v5" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px]">
                            <div className="min-w-0 px-6 py-8 sm:px-9 sm:py-10">
                                <p className="mb-4 font-Cabin text-[10px] font-bold uppercase tracking-[0.25em] text-cafe-gold">
                                    Sobre esta experiencia
                                </p>

                                <p className="max-w-3xl font-raleway text-sm font-medium leading-8 text-text-main sm:text-base">
                                    {evento.Descripcion}
                                </p>

                                {evento.Informacion && (
                                    <div className="mt-6 border-l-2 border-cafe-gold/50 pl-4">
                                        <p className="font-raleway text-sm leading-7 text-stone-500">
                                            {evento.Informacion}
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div className="relative flex flex-col justify-center overflow-hidden bg-cafe-gold px-6 py-8 sm:px-8">
                                <span className="absolute -bottom-8 -right-2 font-Cabin text-[150px] font-bold leading-none text-text-main/6">
                                    {evento.CupoMaximo}
                                </span>

                                <div className="relative">
                                    <div className="mb-5 flex h-11 w-11 items-center justify-center border border-text-main/20 text-text-main">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                                            <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                            <circle cx="10" cy="7" r="4" />
                                            <path d="M20 8v6M23 11h-6" />
                                        </svg>
                                    </div>

                                    <p className="font-Cabin text-[10px] font-bold uppercase tracking-[0.22em] text-text-main/65">
                                        Aforo máximo
                                    </p>

                                    <div className="mt-1 flex items-baseline gap-2">
                                        <span className="font-Cabin text-6xl font-bold leading-none tracking-tight text-text-main">
                                            {evento.CupoMaximo}
                                        </span>
                                        <span className="font-raleway text-xs font-semibold text-text-main/70">
                                            personas
                                        </span>
                                    </div>

                                    <div className="mt-6 h-px w-full bg-text-main/20" />

                                    <p className="mt-3 font-raleway text-xs leading-5 text-text-main/65">
                                        Capacidad total permitida para esta experiencia.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 border-t border-stone-200 bg-[#FCFBF9] sm:grid-cols-3">
                            <div className="flex items-center gap-4 px-6 py-5 sm:px-8">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-cafe-gold/30 text-cafe-gold">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                                        <rect x="3" y="5" width="18" height="16" rx="1" />
                                        <path d="M16 3v4M8 3v4M3 10h18" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <p className="font-Cabin text-[10px] font-bold uppercase tracking-[0.18em] text-stone-400">
                                        Fecha
                                    </p>
                                    <p className="mt-1 font-raleway text-sm font-bold text-text-main">
                                        {new Date(evento.Fecha).toLocaleDateString("es-PE", {
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric",
                                            timeZone: "UTC"
                                        })}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 border-t border-stone-200 px-6 py-5 sm:border-l sm:border-t-0 sm:px-8">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-cafe-gold/30 text-cafe-gold">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                                        <circle cx="12" cy="12" r="9" />
                                        <path d="M12 7v5l3 2" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-Cabin text-[10px] font-bold uppercase tracking-[0.18em] text-stone-400">
                                        Hora de inicio
                                    </p>
                                    <p className="mt-1 font-raleway text-sm font-bold text-text-main">
                                        {evento.HoraInicio}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 border-t border-stone-200 px-6 py-5 sm:border-l sm:border-t-0 sm:px-8">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-cafe-gold/30 text-cafe-gold">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                                        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="10" cy="7" r="4" />
                                        <path d="M20 8v6M23 11h-6" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-Cabin text-[10px] font-bold uppercase tracking-[0.18em] text-stone-400">
                                        Participantes
                                    </p>
                                    <p className="mt-1 font-raleway text-sm font-bold text-text-main">
                                        Máximo {evento.CupoMaximo}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="h-1 w-0 bg-cafe-gold transition-all duration-700 group-hover:w-full" />
                    </article>
                ))}
            </div>




        </section>
    )
}
