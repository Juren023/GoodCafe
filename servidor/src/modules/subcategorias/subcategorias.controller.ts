import type { RequestHandler } from "express";
import { getAllSubcategorias } from "./subcategorias.model";

export const listaSubcategorias: RequestHandler = async (_req, res, next) => {
    try {
        const { rows } = await getAllSubcategorias();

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
