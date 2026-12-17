
import { useNavigate, Link } from "react-router";
import { useEffect } from "react";

export const Pagina404 = () => {
    const navigate = useNavigate();

    const handleGoBack = () => {
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate("/");
        }
    };

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, []);

    return (
        <main
            className="relative isolate flex min-h-[85svh] w-full items-center justify-center overflow-hidden bg-[#171310] px-6 pb-20 pt-36 text-white sm:px-10"
            aria-labelledby="error-title" >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
            >
                <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-cafe-gold/10 blur-[120px]" />

                <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cafe-gold/10 blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                        backgroundSize: "65px 65px",
                    }}
                />

                <div className="absolute left-1/2 top-1/2 h-130 w-130 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cafe-gold/10 sm:h-162.5 sm:w-162.5" />

                <div className="absolute left-1/2 top-1/2 h-105 w-420px -translate-x-1/2 -translate-y-1/2 rounded-full border border-cafe-gold/10 sm:h-132.5 sm:w-132.5" />
            </div>

            <section className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">

                <div className="mb-8 flex items-center gap-3 animate-fade-in">
                    <span className="h-px w-8 bg-cafe-gold" />

                    <span className="font-Cabin text-xs font-semibold uppercase tracking-[0.35em] text-cafe-gold sm:text-sm">
                        GoodCafe · Error 404
                    </span>

                    <span className="h-px w-8 bg-cafe-gold" />
                </div>

                <div className="relative mb-4 select-none">
                    <span
                        aria-hidden="true"
                        className="block font-Cabin text-[clamp(9rem,28vw,19rem)] font-bold leading-[0.8] tracking-[-0.09em] text-transparent bg-clip-text bg-linear-to-b from-[#F0D5B3] via-[#D3A471] to-[#805D3D] animate-float"
                    >
                        404
                    </span>

                    <span
                        aria-hidden="true"
                        className="absolute -right-5 top-0 h-3 w-3 rounded-full bg-cafe-gold shadow-[0_0_25px_rgba(211,164,113,0.8)] sm:-right-8 sm:h-4 sm:w-4"
                    />
                </div>

                <div className="mb-8 flex items-center gap-3">
                    <span className="h-px w-10 bg-cafe-gold/40" />

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        className="h-5 w-5 text-cafe-gold"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 8h12l-1 11H7L6 8Z"
                        />
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 8a3 3 0 0 1 6 0"
                        />
                    </svg>

                    <span className="h-px w-10 bg-cafe-gold/40" />
                </div>

                <h1
                    id="error-title"
                    className="mb-4 font-raleway text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl"
                >
                    Looks like this page
                    <span className="block text-cafe-gold">
                        ran out of coffee.
                    </span>
                </h1>

                <p className="mx-auto mb-10 max-w-lg font-raleway text-sm leading-7 text-white/55 sm:text-base">
                    We couldn't find what you're looking for. The link may have changed or the page may no longer be available. Either way, there's always a good reason to come back and enjoy GoodCafe.
                </p>

                <div className="flex w-full flex-col items-center justify-center gap-5 sm:w-auto sm:flex-row">

                    <Link
                        to="/"
                        className="group inline-flex w-full items-center justify-center gap-3 rounded-sm bg-cafe-gold px-8 py-4 font-Cabin text-sm font-bold uppercase tracking-[0.15em] text-[#171310] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E6BD91] hover:shadow-[0_10px_35px_rgba(211,164,113,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3A471] focus-visible:ring-offset-4 focus-visible:ring-offset-[#171310] sm:w-auto"
                    >
                        Back to home

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19 12H5m7 7-7-7 7-7"
                            />
                        </svg>
                    </Link>

                    <button
                        type="button"
                        onClick={handleGoBack}
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-sm border border-white/20 px-8 py-4 font-Cabin text-sm font-semibold uppercase tracking-[0.15em] text-white/75 transition-all duration-300 hover:border-cafe-gold hover:text-cafe-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3A471] focus-visible:ring-offset-4 focus-visible:ring-offset-[#171310] sm:w-auto"
                    >
                        Go back

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 12h14m-7-7 7 7-7 7"
                            />
                        </svg>
                    </button>
                </div>

                <p className="mt-12 font-raleway text-xs tracking-wide text-white/40">
                    Looking for something special?
                    <Link
                        to="/menu"
                        className="ml-2 font-semibold text-cafe-gold underline decoration-cafe-gold/40 underline-offset-4 transition-colors duration-300 hover:text-[#F0D5B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3A471]"
                    >
                        Explore our menu
                    </Link>
                </p>

            </section>
        </main>
    );
};
