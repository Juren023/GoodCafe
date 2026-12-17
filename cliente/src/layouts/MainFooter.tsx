import { DATA_EVENTOS, type EventoItem } from "../Data/EventoData"
import { SOCIAL_ICONS, type SocialIcon } from "../Data/SocialData"

export const MainFooter = () => {
    return (
        <footer className="mx-auto bg-text-main font-raleway">
            <div className="max-w-7xl mx-auto py-15 px-4">
                <div className="grid 
                                grid-cols-1
                                md:grid-cols-3
                                gap-12
                                py-10 
                                text-white 
                                tracking-wider">

                    <div className="text-sm">
                        <p className="mb-8 font-semibold">FIND US</p>
                        <ul className="space-y-2 text-gray-400 flex flex-col gap-3">
                            <li>
                                <a target="_blank" href="https://maps.app.goo.gl/zEVthiBXWfuUsV8A8"
                                    className="border-b
                                            pb-1 
                                            text-cafe-gold
                                            hover:text-white
                                            hover:border-amber-700
                                            transition-all
                                            duration-300 ">

                                    AV. LA FONTANA 955, LA MOLINA 15024</a>
                            </li>
                            <li>Tel: 999 999 999</li>
                            <li>Email: example@goodcafe.com</li>
                        </ul>
                    </div>

                    <div>
                        <p className="mb-8 text-sm font-semibold">RECENT EVENT</p>
                        <div className="grid grid-cols-3 gap-2">

                            {DATA_EVENTOS.slice(0, 6).map((evento: EventoItem) => (

                                <div key={evento.id} className="flex justify-center aspect-square w-full">
                                    <a href="#" className="h-full w-full group">

                                        <figure className="w-full h-full overflow-hidden bg-black/20">

                                            <img
                                                className="w-full 
                                                            h-full 
                                                            object-cover 
                                                            transition-all 
                                                            duration-500 
                                                            ease-in-out 
                                                            group-hover:brightness-50 
                                                            group-hover:scale-110 "

                                                src={evento.img}
                                                alt={evento.alt}
                                                loading='lazy'
                                            />
                                        </figure>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="mb-8 text-sm font-semibold">STAY CONNECTED</p>
                        <span className=" text-gray-400 block mb-3">
                            Don't miss GoodCafe latest news and events. Find us in social services:
                        </span>

                        <div className="flex gap-6 items-center mt-10">

                            {SOCIAL_ICONS.map((social: SocialIcon) => (
                                <a key={social.id}
                                    href={social.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.nombre}
                                    className="text-white 
                                                hover:text-cafe-gold 
                                                transition-colors 
                                                duration-300" >
                                    <svg
                                        className= "h-6 w-6"
                                        fill="currentColor"
                                        viewBox="0 0 24 24" >
                                        <path d={social.path} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <div className="bg-black py-10 text-center text-gray-500">
                <p>&copy; 2026 GoodCafe. Todos los derechos reservados.</p>
            </div>
        </footer>
    )
}
