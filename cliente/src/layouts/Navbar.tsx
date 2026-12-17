import { NavLink } from "react-router";
import { MENU_ITEMS, ACTION_ICONS } from "../Data/HeaderData";

interface NavbarProps {
    isScrolled: boolean;
}

export const Navbar = ({ isScrolled }: NavbarProps) => {
    return (
        <nav className="hidden md:block">
            <ul
                className={`flex items-center justify-center space-x-8 font-semibold tracking-wide transition-colors duration-300 ${
                    isScrolled ? "text-gray-800" : "text-white"
                }`}
            >
                {MENU_ITEMS.map((item) => (
                    <li key={item.path}>
                        <NavLink
                            to={item.path}
                            end={item.path === "/"}
                            
                            className={({ isActive }) => `
                                relative pb-2 text-sm font-semibold tracking-normal transition-colors duration-300
                                after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2
                                after:h-0.5 after:w-0 after:transition-all after:duration-300
                                ${
                                    isActive
                                        ? isScrolled
                                            ? "text-cafe-gold after:w-full after:bg-cafe-gold"
                                            : "text-white after:w-full after:bg-white"
                                        : isScrolled
                                        ? "text-gray-800 hover:text-cafe-gold hover:after:w-full hover:after:bg-cafe-gold"
                                        : "text-white hover:after:w-full hover:after:bg-white"
                                }
                            `}
                        >
                            <span className="uppercase">{item.name}</span>
                        </NavLink>
                    </li>
                ))}

                {ACTION_ICONS.map((icon) => (
                    <li key={icon.id}>
                        <button
                            onClick={() => icon.accion}
                            type="button"
                            className={`transition-opacity hover:opacity-75 ${
                                isScrolled ? "text-gray-400" : "text-white"
                            }`}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className={icon.size}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d={icon.path} />
                            </svg>
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};