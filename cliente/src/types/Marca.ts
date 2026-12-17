export interface Marca {
    Id: number;
    Nombre: string;
    Pais: string;
    Sede: string;
    Fundador: string;
    Creacion: number;
    Sectores: string;
    Lema: string;
    Ceo: string;
}

export interface Paginacion {
    total_filas: number;
    total_paginas: number;
    filas_pagina: number;
    numero_pagina: number;
}

export interface RespuestaMarcas {
    success: boolean;
    paginacion: Paginacion;
    data: Marca[];
}

export interface MarcasParams {
    filasPagina: number;
    numeroPagina: number;
    ordenarPor: string;
    direccion: "ASC" | "DESC";
    buscar: string;
}