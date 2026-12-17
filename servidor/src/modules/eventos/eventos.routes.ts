import { Router } from "express";
import { actualizarEvento, crearEvento, eliminarPais, listarEventos, obtenerEvento } from "./eventos.controller";

const router = Router();

router.get("/", listarEventos);
router.get("/:idEvento", obtenerEvento);
router.post("/", crearEvento);

router.put("/:idEvento", actualizarEvento);

router.delete("/:idEvento", eliminarPais);


export default router;