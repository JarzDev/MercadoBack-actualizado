"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const producto_controller_1 = require("../controllers/producto.controller");
const router = (0, express_1.Router)();
exports.router = router;
// Rutas para productos (sin autenticación por simplicidad en el demo)
router.get('/productos', producto_controller_1.getItems);
router.get('/productos/:id', producto_controller_1.getItem);
router.post('/productos', producto_controller_1.postItem);
router.put('/productos/:id', producto_controller_1.putItem);
router.delete('/productos/:id', producto_controller_1.deleteItem);
