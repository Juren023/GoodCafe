import type { RequestHandler } from "express";
import { getAllCategorias } from "./categorias.model";

export const listaCategorias: RequestHandler = async (_req, res, next) => {
    try {
        const { rows } = await getAllCategorias();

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
