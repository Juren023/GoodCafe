import { Router } from "express";
import { listaProductoById, listaProductos } from "./productos.controller";

const router = Router();

router.get("/", listaProductos);
router.get("/:id", listaProductoById);

export default router;