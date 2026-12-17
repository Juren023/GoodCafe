import banner from '../assets/Banner-GoodCafe.jpg'
import { useLocation } from 'react-router';

interface BannerProps {
    height?: string;
    showButtons?: boolean;
    name?: string;
}

export const Banner = ( { height = 'h-100', showButtons = false, name }: BannerProps) => {

    const location = useLocation();
    const currentPath = location.pathname.replace('/', '').toUpperCase().replace(/-/g, ' ');
    const banerTitle =  name != null ? name.toLocaleUpperCase() : (!currentPath || currentPath == 'HOME') ? 'CAFE' : currentPath;
    
    return (
        <div className="relative w-full overflow-hidden">

            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
                    <p className={`pb-5 ${showButtons == false ? 'text-transparent pb-15' : 'text-white' }`}> 
                        WELCOME TO GOODCAFE </p>
                <h3 className="text-7xl font-semibold text-white tracking-widest drop-shadow-md">
                    {banerTitle}
                </h3>
            </div>

            {showButtons && (
                <div className="absolute inset-0 z-10 flex items-end justify-between text-white text-center px-20 pb-24 tracking-widest">

                    <div>
                        <p className="text-lg font-medium tracking-widest">WE ARE OPEN AT:</p>
                        <button className="text-sm text-gray-400 mt-1 cursor-pointer">
                            <span className="border-b border-gray-400 pb-0.5 transition-colors duration-200 hover:border-white hover:text-white">
                                OPENING HOURS
                            </span>
                        </button>
                    </div>

                    <div>
                        <p className="text-lg font-medium tracking-widest">BEAT THE QUEUE</p>
                        <button className="text-sm text-gray-400 mt-1 cursor-pointer">
                            <span className="border-b border-gray-400 pb-0.5 transition-colors duration-200 hover:border-white hover:text-white">
                                BOOK ONLINE
                            </span>
                        </button>
                    </div>
                </div>
            )}
            <figure>
                <img
                    src={banner}
                    className={`w-full object-cover brightness-60 ${height}`}
                    alt="banner-GoodCafe"
                />
            </figure>
        </div>
    )
}