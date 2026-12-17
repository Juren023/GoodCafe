import { RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

interface Producto extends RowDataPacket {
    Id: number;
    Nombre: string;
    IdSubCategoria: number;
    Precio: number;
    Descripcion: string | null;
    Img: string;
    Stock: number;
    Valoraciones: number;
    Rating: number;
    Detalle: string;
    SKU: string;
}


export const getAllProductos = async () => {
    const [rows] = await pool.query<Producto[]>(
        `SELECT * FROM Productos `
    );

    return {
        rows,
    }
}

export const getProductoById = async (id: number) => {
    const [rows] = await pool.query<Producto[]>(
        "SELECT * FROM Productos WHERE Id = ?",
        [id]
    );

    return {
        rows,
    }
}