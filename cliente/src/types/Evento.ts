export interface Evento {
    Id: number;
    Nombre: string;
    Descripcion: string;
    Informacion: string;
    Fecha: string;
    HoraInicio: string;
    CupoMaximo: number;
    Activo: boolean;
    CreadoEn?: string;
}


export interface RespuestaEventos {
    success: boolean;
    data: Evento[];
}

export type EventoInput = Omit<Evento, "Id"> 

export interface RespuestaEvento {
    success: boolean;
    data: Evento;
}