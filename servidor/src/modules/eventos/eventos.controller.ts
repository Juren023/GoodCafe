import type { RequestHandler } from "express";
import { deleteEvento, findEventoById, getAllEventos, insertEvento, updateEvento } from "./eventos.model";

const parseIdPositivo = (valor: unknown): number | null => {
    const num = Number(valor);
    return Number.isInteger(num) && num > 0 ? num : null;
};

export const listarEventos: RequestHandler = async (_req, res, next) => {
    try {
        res.json({ success: true, data: await getAllEventos() });
    } catch (error) {
        next(error);
    }
};

export const obtenerEvento: RequestHandler = async (req, res, next) => {
    try {
        const idEvento = parseIdPositivo(req.params.idEvento);
        if (!idEvento) {
            res.status(400).json({
                success: false,
                message: "El ID del evento proporcionado no es válido",
            });
            return;
        }

        const row = await findEventoById(idEvento);
        if (!row) {
            res.status(404).json({
                success: false,
                message: "Evento no encontrado",
            });
            return;
        }

        res.json({ success: true, data: row });
    } catch (error) {
        next(error);
    }
};

export const crearEvento: RequestHandler = async (req, res, next) => {
    try {
        const {
            Nombre,
            Descripcion = null,
            Informacion = null,
            Fecha,
            HoraInicio = null,
            CupoMaximo = 20,
            Activo = true,
        } = req.body
        const idEvento = await insertEvento({ Nombre, Descripcion, Informacion, Fecha, HoraInicio, CupoMaximo, Activo })
        res.status(201).json({ success: true, data: { idEvento, Nombre, Descripcion, Informacion, Fecha, HoraInicio, CupoMaximo, Activo } })

    } catch (error) {
        next(error)
    }
}

export const actualizarEvento: RequestHandler = async (req, res, next) => {
    try {
        const idEvento = parseIdPositivo(req.params.idEvento);
        if (!idEvento) {
            res.status(400).json({
                success: false,
                message: "El ID del evento proporcionado no es válido",
            });
            return;
        }

        const {
            Nombre,
            Descripcion = null,
            Informacion = null,
            Fecha,
            HoraInicio = null,
            CupoMaximo = 20,
            Activo = true,
        } = req.body

        const update = await updateEvento(idEvento, { Nombre, Descripcion, Informacion, Fecha, HoraInicio, CupoMaximo, Activo });
        if (!update) {
            res.status(404).json({
                success: false,
                message: "Evento no encontrado",
            });
            return;
        }

        res.json({ success: true, data: { idEvento, Nombre, Descripcion, Informacion, Fecha, HoraInicio, CupoMaximo, Activo } })

    } catch (error) {
        next(error)
    }
}

export const eliminarPais: RequestHandler = async (req, res, next) => {
    try {
        const idEvento = parseIdPositivo(req.params.idEvento);
        if (!idEvento) {
            res.status(400).json({
                success: false,
                message: "El ID del evento proporcionado no es válido",
            });
            return;
        }

        const deleted = await deleteEvento(idEvento);
        if (!deleted) {
            res.status(404).json({
                success: false,
                message: "Pais no encontrado",
            });
            return;
        }

        res.json({ success: true, message: "Evento eliminado correctamente" })

    } catch (error) {
        next(error)
    }
}
