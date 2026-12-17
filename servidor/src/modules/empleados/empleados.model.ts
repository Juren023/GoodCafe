import type { RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

export interface Empleado extends RowDataPacket {
    Id: number;
    Nombre: string;
    Apellido: string;
    IdCargo: number;
    Email: string;
    Salario: number;
    Activo: number;
    foto_url: string;
}

export const getAllEmpleados = async () => {
    const [rows] = await pool.query<Empleado[]>(
        "SELECT * FROM Empleados"
    );

    return {
        rows,
    };
};
