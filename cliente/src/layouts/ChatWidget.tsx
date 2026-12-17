export const ChatWidget = () => {
    return (
        <a href="https://www.messenger.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Presale chat"
            className="fixed bottom-4 
                        left-4 
                        z-50 flex 
                        items-center 
                        gap-2.5 
                        rounded-sm 
                        bg-[#0084FF] 
                        px-2 
                        py-2 
                        font-sans 
                        text-white 
                        shadow-lg 
                        transition-all 
                        duration-300 
                        hover:bg-[#0073e6]" >

            <svg
                className="w-6 h-6 fill-current shrink-0"
                viewBox="0 0 24 24" >
                <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.909 1.458 5.512 3.738 7.202V22l3.385-1.858c.905.251 1.867.388 2.877.388 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.092 12.336l-2.55-2.723-4.975 2.723 5.47-5.808 2.586 2.723 4.938-2.723-5.469 5.808z" />
            </svg>

            <span className="text-lg tracking-wide whitespace-nowrap">
                Presale chat
            </span>
        </a>
    );
};