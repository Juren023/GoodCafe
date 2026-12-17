
export interface ImagenItem {
    id: string,
    nombre: string,
    src: string,
    alt: string
}

export const IMAGENES_DATA: ImagenItem[] = [
    {
        id: 'americano',
        nombre: 'Café Americano',
        src: '/public/productos/cafes/Americano.jpg',
        alt: 'Cafe-Americano-GoodCafe'
    },
    {
        id: 'capuccino',
        nombre: 'Capuccino',
        src: '/public/productos/cafes/Capuccino.jpg',
        alt: 'Cafe-Capuccino-GoodCafe'
    },
    {
        id: 'cortado',
        nombre: 'Café Cortado',
        src: '/public/productos/cafes/Cortado.jpg',
        alt: 'Cafe-Cortado-GoodCafe'
    },
    {
        id: 'espresso',
        nombre: 'Café Espresso',
        src: '/public/productos/cafes/Espresso.jpg',
        alt: 'Cafe-Espresso-GoodCafe'
    },
    {
        id: 'flat-white',
        nombre: 'Flat White',
        src: '/public/productos/cafes/Flat-White.jpg',
        alt: 'CafelatWhite-GoodCafe'
    },
    {
        id: 'irish-coffee',
        nombre: 'Irish Coffee',
        src: '/public/productos/cafes/Irish-Coffee.jpg',
        alt: 'Cafe-IrishCoffee-GoodCafe'
    },
    {
        id: 'latte',
        nombre: 'Café Latte',
        src: '/public/productos/cafes/Latte.jpg',
        alt: 'Cafe-Latte-GoodCafe'
    },
    {
        id: 'macchiato',
        nombre: 'Café Macchiato',
        src: '/public/productos/cafes/Macchiato.jpg',
        alt: 'Cafe-Macchiato-GoodCafe'
    },
    {
        id: 'mocha',
        nombre: 'Café Mocha',
        src: '/public/productos/cafes/Mocha.jpg',
        alt: 'Cafe-Mocha-GoodCafe'
    }
];
