import { Outlet } from "react-router"
import { MainFooter } from "./MainFooter"
import { MainHeader } from "./MainHeader"

export const RootLayout = () => {
    return (
        <>
            <MainHeader />

            <Outlet />

            <MainFooter />
        </>
    )
}
