"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const products_1 = require("./products");
const router = (0, express_1.Router)();
exports.router = router;
// Ruta de estado del servidor
router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'calcularMercado Backend API funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});
// Rutas de productos
router.use('/', products_1.router);
