import { Router } from "express";
import { router as productRoutes } from "./products";

const router = Router();

// Ruta de estado del servidor
router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'calcularMercado Backend API funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});

// Rutas de productos
router.use('/', productRoutes);

export { router };