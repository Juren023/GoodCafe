import type { RequestHandler } from "express";
import { getAllCargos } from "./cargos.model";

export const listaCargos: RequestHandler = async (_req, res, next) => {
    try {
        const { rows } = await getAllCargos();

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
