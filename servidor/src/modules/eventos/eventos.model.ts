import { ResultSetHeader, type RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

export interface Evento extends RowDataPacket {
    Id: number;
    Nombre: string;
    Descripcion: string | null;
    Informacion: string | null;
    Fecha: string;
    HoraInicio: string | null;
    CupoMaximo: number;
    Activo: boolean | number;
    CreadoEn?: string;
}

export interface EventoInput {
    Nombre: string;
    Descripcion?: string | null;
    Informacion?: string | null;
    Fecha: string;
    HoraInicio?: string | null;
    CupoMaximo?: number;
    Activo?: boolean;
}

export const getAllEventos = async () =>
    (await pool.query<Evento[]>("SELECT * FROM Eventos ORDER BY Fecha ASC"))[0];

export const findEventoById = async (idEvento: number) => {
    const rows = (
        await pool.query<Evento[]>("SELECT * FROM Eventos WHERE Id = ?", [idEvento])
    )[0];
    return rows[0] ?? null;
};

export const insertEvento = async (data: EventoInput): Promise<number> => {
    const [result] = await pool.query<ResultSetHeader>(
        `INSERT INTO Eventos
            (Nombre, Descripcion, Informacion, Fecha, HoraInicio, CupoMaximo, Activo)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            data.Nombre.trim(),
            data.Descripcion ?? null,
            data.Informacion ?? null,
            data.Fecha,
            data.HoraInicio ?? null,
            data.CupoMaximo ?? 20,
            data.Activo ?? true,
        ]
    );

    return result.insertId;
};

export const updateEvento = async (
    idEvento: number,
    data: EventoInput
): Promise<boolean> => {
    const [result] = await pool.query<ResultSetHeader>(
        `UPDATE Eventos
         SET Nombre = ?,
             Descripcion = ?,
             Informacion = ?,
             Fecha = ?,
             HoraInicio = ?,
             CupoMaximo = ?,
             Activo = ?
         WHERE Id = ?`,
        [
            data.Nombre.trim(),
            data.Descripcion ?? null,
            data.Informacion ?? null,
            data.Fecha,
            data.HoraInicio ?? null,
            data.CupoMaximo ?? 20,
            data.Activo ?? true,
            idEvento,
        ]
    );

    return result.affectedRows > 0;
};

export const deleteEvento = async (
    idEvento: number,
): Promise<boolean> => {
    const [result] = await pool.query<ResultSetHeader>(
        `DELETE FROM Eventos WHERE Id = ?`,
        [idEvento,]
    );

    return result.affectedRows > 0;
};