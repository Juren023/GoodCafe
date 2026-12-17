import logoGoodCafeBlack from "../assets/logo/Good-Cafe-logo-black.png";
import logoGoodCafeWhite from "../assets/logo/Good-Cafe-logo-white.png";
import { NavLink } from "react-router";
import { Navbar } from "./Navbar";
import { useIsScrolled } from "./useIsScroolled";

export const MainHeader = () => {
    const isScrolled = useIsScrolled(20);

    return (
        <header
            className={`fixed top-0 left-0 z-50 w-full pr-12 transition-all duration-300 ${
                isScrolled
                    ? "bg-white text-gray-800 shadow-md pl-16"
                    : "bg-transparent text-white py-3 pl-8"
            }`}
        >
            <div className="mx-auto flex max-w-8xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center">
                    <NavLink
                        to="/"
                        className={`relative inline-block transition-all duration-500 ${
                            isScrolled ? "h-16 w-40" : "h-24 w-60"
                        }`}
                    >
                        <img
                            src={logoGoodCafeWhite}
                            alt="Logo GoodCafe White"
                            className={`absolute inset-0 h-full w-auto object-contain transition-opacity duration-500 ${
                                isScrolled ? "opacity-0" : "opacity-100"
                            }`}
                        />
                        <img
                            src={logoGoodCafeBlack}
                            alt="Logo GoodCafe Black"
                            className={`absolute inset-0 h-full w-auto object-contain transition-opacity duration-500 ${
                                isScrolled ? "opacity-100" : "opacity-0"
                            }`}
                        />
                    </NavLink>
                </div>

                <div className="flex items-center">
                    <Navbar isScrolled={isScrolled} />
                </div>

                <div className="flex md:hidden">
                    <button
                        type="button"
                        className={`transition-colors duration-300 focus:outline-none ${
                            isScrolled ? "text-gray-800" : "text-white"
                        }`}
                        aria-label="Toggle Menu"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="h-8 w-8"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
};