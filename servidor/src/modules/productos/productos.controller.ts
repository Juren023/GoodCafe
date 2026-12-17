import { RequestHandler } from "express";
import { getAllProductos, getProductoById } from "./productos.model";


export const listaProductos: RequestHandler = async (_req, res, next) => {

    try {
        const { rows } = await getAllProductos();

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

export const listaProductoById: RequestHandler = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const { rows } = await getProductoById(id);

        if (rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "Producto no encontrado",
            });
            return;
        };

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