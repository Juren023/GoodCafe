import { Router } from "express";
import { listaEmpleados } from "./empleados.controller";

const router = Router();

router.get("/", listaEmpleados);

export default router;
