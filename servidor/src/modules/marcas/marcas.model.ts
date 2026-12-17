import type { RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

export interface Marca extends RowDataPacket {
    Id: number;
    Nombre: string;
    Pais: string;
    Sede: string;
    Fundador: string;
    Creacion: string;
    Sectores: string;
    Lema: string;
    Ceo: string;
    total: number;
}

const COLUMNAS_PERMITIDAS = [
    "Id",
    "Nombre",
    "Pais",
    "Sede",
    "Fundador",
    "Creacion",
    "Sectores",
    "Lema",
    "Ceo",
];

export const getAllMarcas = async (
    filasPagina: number,
    numeroPagina: number,
    ordenarPor: string,
    direccion: string,
    buscar: string
) => {
    const limit = Number.isInteger(filasPagina) && filasPagina > 0 ? filasPagina : 10;
    const page = Number.isInteger(numeroPagina) && numeroPagina > 0 ? numeroPagina : 1;
    const offset = (page - 1) * limit;

    const columna = COLUMNAS_PERMITIDAS.includes(ordenarPor) ? ordenarPor : "Id";
    const dir = direccion.toUpperCase() === "DESC" ? "DESC" : "ASC";

    let SQLbusqueda = "";
    const params: (string | number)[] = []

    if (buscar.trim() !== "") {

        SQLbusqueda = `
            WHERE (
                Nombre LIKE ?
                OR Pais LIKE ?
                OR Sede LIKE ?
                OR Fundador LIKE ?
                OR Sectores LIKE ?
                OR Lema LIKE ?
                OR Ceo LIKE ?
            )
        `;

        const termino = `%${buscar.trim()}%`
        params.push(termino, termino, termino, termino, termino, termino, termino);
    };

    const rows = (await pool.query<Marca[]>(
        `SELECT * FROM Marcas
        ${SQLbusqueda}
        ORDER BY ${columna} ${dir} 
        LIMIT ? OFFSET ?`,
        params.concat([limit, offset])
    ))[0];

    const rowsCount = (
        await pool.query<Marca[]>(
            `SELECT COUNT(*) AS total FROM Marcas ${SQLbusqueda}`,
            params
        )
    )[0];

    return {
        rows, total: rowsCount[0].total
    };
};