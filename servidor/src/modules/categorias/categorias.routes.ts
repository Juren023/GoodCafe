import { Router } from "express";
import { listaCategorias } from "./categorias.controller";

const router = Router();

router.get("/", listaCategorias);

export default router;
