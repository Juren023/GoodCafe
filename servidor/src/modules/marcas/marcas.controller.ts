import type { RequestHandler } from "express";
import { getAllMarcas } from "./marcas.model";

export const listaMarcas: RequestHandler = async (req, res, next) => {
    try {
        const filasPagina = Number(req.query.filasPagina) || 10;
        const numeroPagina = Number(req.query.numeroPagina) || 1;
        const ordenarPor = String(req.query.ordenarPor || "Id");
        const direccion = String(req.query.direccion || "ASC");
        
        const buscar = String(req.query.buscar || "");

        const { rows, total } = await getAllMarcas(
            filasPagina, numeroPagina, ordenarPor, direccion, buscar);

        const totalPaginas = Math.ceil(total / filasPagina)

        res.json({
            success: true,
            paginacion: {
                total_filas: total,
                total_paginas: totalPaginas,
                filas_pagina: filasPagina,
                numero_pagina: numeroPagina,
            },
            data: rows,
        });
    } catch (error) {
        next(error);
    }
};