import type { RequestHandler } from "express";
import { getAllEmpleados } from "./empleados.model";

export const listaEmpleados: RequestHandler = async (_req, res, next) => {
    try {
        const { rows } = await getAllEmpleados();

        res.json({
            success: true,
            paginacion: {
                total_filas: rows.length,
            },
            data: rows,
        });
    } catch (error) {
        next(error);
    }
};
