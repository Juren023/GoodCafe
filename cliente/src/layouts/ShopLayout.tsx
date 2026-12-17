import { Outlet } from "react-router";
import { Banner } from "./Banner";

export const ShopLayout = () => {
    return (
        <>
            <Banner name="SHOP" />
            <Outlet />
        </>
    );
};