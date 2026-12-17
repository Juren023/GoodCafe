import { Router } from "express";
import { listaProductsAppIOS } from "./productsAppIOS.controller";

const router = Router();

router.get("/", listaProductsAppIOS);

export default router;
