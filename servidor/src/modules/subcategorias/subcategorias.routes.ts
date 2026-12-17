import { Router } from "express";
import { listaSubcategorias } from "./subcategorias.controller";

const router = Router();

router.get("/", listaSubcategorias);

export default router;
