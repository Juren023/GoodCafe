import type { RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

export interface Area extends RowDataPacket {
    Id: number;
    NombreArea: string;
    Descripcion: string;
    Activa: number;
}

export const getAllAreas = async () => {
    const [rows] = await pool.query<Area[]>(
        "SELECT * FROM Areas"
    );

    return {
        rows,
    };
};
