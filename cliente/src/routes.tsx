import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { ShopLayout } from "./layouts/ShopLayout";
import { Home } from "./pages/home/Home";
import { Team } from "./pages/team";
import { Blog } from "./pages/blog/Blog";
import { Events } from "./pages/eventos";
import { Shop } from "./pages/shop";
import { Menu } from "./pages/menu/Menu";
import { AboutUs } from "./pages/about_us/AboutUs";
import { ContacUs } from "./pages/contact_us/ContacUs";
import { Pagina404 } from "./pages/Pagina404";
import { ProductoDetalle } from "./pages/shop/productos/ProductoDetalle";
import { Marcas } from "./pages/proveedores";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: "team", element: <Team /> },
            { path: "about-us", element: <AboutUs /> },
            { path: "blog", element: <Blog /> },
            { path: "events", element: <Events /> },
            {
                element: <ShopLayout />,
                children: [
                    { path: "shop", element: <Shop /> },
                    { path: "productoDetalle/:idproducto", element: <ProductoDetalle /> },
                ],
            },
            { path: "menu", element: <Menu /> },
            { path: "contact-us", element: <ContacUs /> },
            { path: "proveedores", element: <Marcas /> },
            { path: "*", element: <Pagina404 /> },
        ],
    },
]);