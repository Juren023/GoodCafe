import { Router } from "express";
import { listaCargos } from "./cargos.controller";

const router = Router();

router.get("/", listaCargos);

export default router;
