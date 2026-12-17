import type { RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

export interface Categoria extends RowDataPacket {
    Id: number;
    Nombre: string;
}

export const getAllCategorias = async () => {
    const [rows] = await pool.query<Categoria[]>(
        "SELECT * FROM Categorias"
    );

    return {
        rows,
    };
};
