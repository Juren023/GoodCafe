import { IMAGENES_DATA, type ImagenItem } from "../../Data/MostradorData";
import separador from '../../assets/decorativos/separador-decorativo-gold.png'

export const Mostrador = () => {
    return (
        <section className="bg-gray-100 py-20">
            <div className="max-w-6xl mx-auto p-4">

                <div className="mx-auto flex justify-center">

                    <figure className="w-auto">
                        <img className="w-20"
                            src={separador}
                            alt="separador-decorativo" />
                    </figure>
                </div>

                <div className="grid 
                                grid-cols-1 
                                md:grid-cols-3 
                                gap-6 items-center
                                py-20">

                    {IMAGENES_DATA.map((dataImg: ImagenItem) => (
                        <div key={dataImg.id} className="flex h-full w-full justify-center">
                            <figure className="h-auto w-full overflow-hidden">
                                <a
                                    href={dataImg.src}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative block h-full w-full"
                                >
                                    <img
                                        className="h-full w-full object-cover transition-all duration-500 ease-in-out group-hover:scale-115 group-hover:brightness-50"
                                        src={dataImg.src}
                                        loading="lazy"
                                        alt={dataImg.alt}
                                    />

                                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                        <span className="text-6xl font-light rounded-xl  text-white transition-transform duration-300 group-hover:scale-110">
                                            +
                                        </span>
                                    </div>
                                </a>
                            </figure>
                        </div>
                    ))}
                </div>

                <div className="mx-auto flex justify-center">
                    <a href="#"
                        className="bg-text-main 
                                    text-white 
                                    py-3 px-7 
                                    text-sm 
                                    tracking-wider">
                        LOAD MORE
                    </a>
                </div>

            </div>
        </section>
    );
};