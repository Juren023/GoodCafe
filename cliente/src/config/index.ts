export const CONFIG = {
    API_URL: import.meta.env.VITE_API_BASE_URL,
    ENV: import.meta.env.VITE_ENVIRONMENT,

    ENDPOINTS: {
        PRODUCTOS: '/productos',
        CATEGORIAS: '/categorias',
        SUBCATEGORIAS: '/subcategorias',
        EMPLEADOS: '/empleados',
        CARGOS: '/cargos',
        AREAS: '/areas',
        MARCAS: '/marcas',
        EVENTOS: '/eventos'
    }
} as const;