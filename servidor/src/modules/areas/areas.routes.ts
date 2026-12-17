import { Router } from "express";
import { listaAreas } from "./areas.controller";

const router = Router();

router.get("/", listaAreas);

export default router;
