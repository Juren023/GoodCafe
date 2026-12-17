
export const Historia = () => {
    return (
        <section className=" py-30 px-6 sm:px-12 lg:px-24 text-stone-800">
            <div className="max-w-6xl mx-auto px-10 text-center mb-16 tracking-wider">
                <h2 className="font-semibold text-cafe-gold mb-3">
                    GOODCAFE HISTORY
                </h2>
                <p className="text-4xl mx-auto leading-relaxed">
                    We have decided to create a humble yet refined environment where our valued customers can enjoy the highest quality coffee prepared with the utmost care.        </p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center tracking-wider">

                <article className="p-8 flex flex-col justify-between h-full">
                    <div className="font-raleway text-lg text-gray-500 text-justify leading-relaxed">
                        <p>
                            <span className="text-3xl font-raleway leading-none mr-0.5">I</span>t all started with a passionate search for the perfect roast and a fascination with the origin of each bean. We dedicate ourselves to carefully selecting sustainable crops directly from small local producers, ensuring fair trade and guaranteeing a fresh specialty bean with unique and memorable flavor profiles in every cup. Over the years, this commitment has allowed us to build lasting relationships with farming communities that share our dedication to quality.
                        </p>
                    </div>
                </article>

                <article className="p-8 flex flex-col justify-between h-full">
                    <div className="font-raleway text-lg text-gray-500 text-justify leading-relaxed">
                        <p>
                            GoodCafe is not just a coffee shop, it is an urban sanctuary. We designed a space where the aroma of freshly ground coffee, warm architecture, and artisanal care combine to offer you a moment of calm and good conversation. Every corner has been crafted to complement your most important moments, whether it is a creative meeting, a quiet afternoon of reading, or a special reunion.
                        </p>
                    </div>
                </article>
            </div>
        </section>
    );
};

