interface MenuItems {
    name: string,
    path: string,
    activo: boolean;
}

interface ActionIcons {
    id: string,
    size: string,
    path: string;
    accion: string;
}

export const MENU_ITEMS: MenuItems[] = [
    { name: 'Home', path: '/', activo: true },
    /*    { name: 'About Us', path: '/about-us', activo: true }, */
    { name: 'Team', path: '/team', activo: true },
    { name: 'Blog', path: '/blog', activo: true },
    { name: 'Events', path: '/events', activo: true },
    { name: 'Shop', path: '/shop', activo: true },
    { name: 'Menu', path: '/menu', activo: false },
    { name: 'Proveeores', path: '/proveedores', activo: true },
    { name: 'Contact Us', path: '/contact-us', activo: true }
];

export const ACTION_ICONS: ActionIcons[] = [
    {
        id: 'cart',
        size: 'w-7 h-7',
        path: 'M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z',
        accion: "",
    },
    {
        id: 'search',
        size: 'w-5 h-5',
        path: 'm21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z',
        accion: "",
    },
    {
        id: 'menu',
        size: 'w-8 h-8',
        path: 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5',
        accion: "",
    }
];