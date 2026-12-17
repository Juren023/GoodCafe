import type { RequestHandler } from "express";
import { getAllProductsAppIOS } from "./productsAppIOS.model";

export const listaProductsAppIOS: RequestHandler = async (_req, res, next) => {
    try {
        const { rows } = await getAllProductsAppIOS();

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
