import type { RequestHandler } from "express";
import { getAllAreas } from "./areas.model";

export const listaAreas: RequestHandler = async (_req, res, next) => {
    try {
        const { rows } = await getAllAreas();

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
