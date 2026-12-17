import Barista from '../../assets/barista/alex_chem.jpg';
import Nombre from '../../assets/barista/Nombre-Barista-Good-Cafe.png';
import Comilla from '../../assets/decorativos/comilla.png';

export const BaristaQuote = () => {
    return (
        <section className="mx-auto grid grid-cols-1 md:grid-cols-2 items-center tracking-wider bg-gray-100">

            <div className="flex flex-col items-center justify-center text-center sm:p-12 md:p-18">

                <figure className="mb-6 w-8 md:w-12">
                    <img src={Comilla} 
                        alt="Comillas decorativas" 
                        loading='lazy'
                        className="w-full h-auto" />
                </figure>

                <p className="font-serif text-gray-700 text-3xl leading-relaxed">
                    For us, coffee is much more than a morning drink; it's the perfect excuse to pause time, connect with people, and create a space where everyone feels at home. Every bean we roast and every cup we serve at GoodCafe carries the dedication of those of us who love this craft.
                </p>

                <figure className=" w-8 md:w-100">
                    <img src={Nombre} 
                        alt="Firma Alex Chen" 
                        loading='lazy'
                        className="w-full h-auto object-contain" />
                </figure>
            </div>

            <div className="h-full w-full min-h-87.5 md:min-h-125">
                <figure className="h-full w-full">
                    <img
                        src={Barista}
                        alt="Barista-GoodCafe"
                        loading='lazy'
                        className="h-full w-full object-cover object-center" />
                </figure>
            </div>
        </section>
    );
};