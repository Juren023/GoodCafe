import { Banner } from "../../layouts/Banner"
import { ChatWidget } from "../../layouts/ChatWidget"
import { BaristaQuote } from "./BaristaQuote"
import { Eventos } from "./Eventos"
import { Historia } from "./Historia"
import { MenuSeccion } from "./MenuSeccion"
import { Mostrador } from "./Mostrador"

export const Home = () => {
    return (
        <>  
            <Banner height="h-screen" showButtons={true}/>
            <ChatWidget />

            <Historia />
            <BaristaQuote />
            <MenuSeccion />
            <Mostrador />
            <Eventos />
        </>
    )
}
