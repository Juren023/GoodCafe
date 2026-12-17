import type { RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

export interface Cargo extends RowDataPacket {
    Id: number;
    NombreCargo: string;
    IdArea: number;
}

export const getAllCargos = async () => {
    const [rows] = await pool.query<Cargo[]>(
        "SELECT * FROM Cargos"
    );

    return {
        rows,
    };
};
