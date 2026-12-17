import express, { Request, Response } from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler";

import areasRoutes from "./modules/areas/areas.routes";
import cargosRoutes from "./modules/cargos/cargos.routes";
import categoriasRoutes from "./modules/categorias/categorias.routes";
import empleadosRoutes from "./modules/empleados/empleados.routes";
import marcasRoutes from "./modules/marcas/marcas.routes";
import productosRoutes from "./modules/productos/productos.routes";
import productsAppIOSRoutes from "./modules/productsAppIOS/productsAppIOS.routes";
import subcategoriasRoutes from "./modules/subcategorias/subcategorias.routes";
import eventosRoutes from "./modules/eventos/eventos.routes";


export const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/areas", areasRoutes);
app.use("/cargos", cargosRoutes);
app.use("/categorias", categoriasRoutes);
app.use("/empleados", empleadosRoutes);
app.use("/marcas", marcasRoutes);
app.use("/productos", productosRoutes);
app.use("/productsAppIOS", productsAppIOSRoutes);
app.use("/subcategorias", subcategoriasRoutes);
app.use("/eventos", eventosRoutes);

app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        error: "Ruta no encontrada",
    });
});

app.use(errorHandler);
