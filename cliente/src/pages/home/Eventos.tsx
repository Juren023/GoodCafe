import decorativoDark from '../../assets/decorativos/separador-decorativo-dark.png'
import { DATA_EVENTOS, type EventoItem } from '../../Data/EventoData'

export const Eventos = () => {

    return (
        <section className="p-15">
            <div className="mx-auto max-w-6xl py-10 flex flex-col text-center justify-center items-center tracking-widerst">

                <div className="py-10 px-20">
                    <span className="text-cafe-gold">
                        GOODCAFE NEWS & EVENTS</span>
                    <p className="py-3 text-4xl leading-15">
                        Stay informed, don't miss our latest news and events. Great event each week. Do not stay away, join us </p>
                </div>

                <div className="py-10 space-y-6">

                    {DATA_EVENTOS.slice(0, 3).map((evento : EventoItem) => (
                    <div key={evento.id}
                        className="flex 
                                flex-col 
                                gap-1">

                        <span className="text-sm text-gray-400">{evento.fecha}</span>

                        <a href="#"
                            className="text-2xl 
                                            text-cafe-gold 
                                            font-semibold 
                                            hover:underline">
                            {evento.titulo}
                        </a>
                    </div>
                    ))}
                </div>

                <div className="h-20 w-20">
                    <figure>
                        <img src={decorativoDark}
                            className='h-full w-full'
                            alt="Decorativo-Dark" />
                    </figure>
                </div>

            </div>
        </section>
    )
}
