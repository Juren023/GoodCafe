import { Router } from "express";
import { listaMarcas } from "./marcas.controller";

export default Router().get("/", listaMarcas);