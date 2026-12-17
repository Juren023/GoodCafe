import type { RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

export interface Subcategoria extends RowDataPacket {
    Id: number;
    Nombre: string;
    IdCategoria: number;
}

export const getAllSubcategorias = async () => {
    const [rows] = await pool.query<Subcategoria[]>(
        "SELECT * FROM Subcategorias"
    );

    return {
        rows,
    };
};
