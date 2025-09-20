import { Router } from "express";
import { getItems, getItem, postItem, putItem, deleteItem } from "../controllers/producto.controller";

const router = Router();

// Rutas para productos (sin autenticación por simplicidad en el demo)
router.get('/productos', getItems);
router.get('/productos/:id', getItem);
router.post('/productos', postItem);
router.put('/productos/:id', putItem);
router.delete('/productos/:id', deleteItem);

export { router };