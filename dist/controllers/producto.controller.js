"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getItemsByuserId = exports.deleteItem = exports.putItem = exports.postItem = exports.getItem = exports.getItems = void 0;
const productos_1 = __importDefault(require("../models/productos"));
const getItems = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const productos = yield productos_1.default.findAll({
            order: [['createdAt', 'DESC']] // Ordenar por fecha de creación, más reciente primero
        });
        res.json(productos);
    }
    catch (e) {
        console.error('Error al obtener productos:', e);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudieron obtener los productos'
        });
    }
});
exports.getItems = getItems;
const getItem = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const product = yield productos_1.default.findByPk(id);
        if (product) {
            res.json(product);
        }
        else {
            res.status(404).json({
                error: 'Producto no encontrado',
                message: `No existe un producto con el id ${id}`
            });
        }
    }
    catch (e) {
        console.error('Error al obtener producto:', e);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudo obtener el producto'
        });
    }
});
exports.getItem = getItem;
const getItemsByuserId = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const product = yield productos_1.default.findAll({ where: { user_id: id } });
    if (product) {
        res.json(product);
    }
    else {
        res.status(404).json({
            msg: `No existe un producto con el id ${id}`
        });
    }
});
exports.getItemsByuserId = getItemsByuserId;
const postItem = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { producto, precio, cantidad, fecha } = req.body;
        // Validaciones básicas
        if (!producto || !precio || !cantidad) {
            return res.status(400).json({
                error: 'Datos incompletos',
                message: 'Los campos producto, precio y cantidad son obligatorios'
            });
        }
        const nuevoProducto = yield productos_1.default.create({
            producto,
            precio: parseFloat(precio),
            cantidad: parseInt(cantidad),
            fecha: fecha ? new Date(fecha) : new Date(),
            listo: false
        });
        res.status(201).json(nuevoProducto);
    }
    catch (error) {
        console.error('Error al crear producto:', error);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudo crear el producto'
        });
    }
});
exports.postItem = postItem;
const putItem = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { producto, precio, cantidad, listo } = req.body;
        const product = yield productos_1.default.findByPk(id);
        if (product) {
            yield product.update({
                producto: producto || product.get('producto'),
                precio: precio ? parseFloat(precio) : product.get('precio'),
                cantidad: cantidad ? parseInt(cantidad) : product.get('cantidad'),
                listo: listo !== undefined ? listo : product.get('listo')
            });
            res.json(product);
        }
        else {
            res.status(404).json({
                error: 'Producto no encontrado',
                message: `No existe un producto con el id ${id}`
            });
        }
    }
    catch (error) {
        console.error('Error al actualizar producto:', error);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudo actualizar el producto'
        });
    }
});
exports.putItem = putItem;
const deleteItem = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const product = yield productos_1.default.findByPk(id);
        if (product) {
            yield product.destroy();
            res.json({
                message: 'Producto eliminado exitosamente',
                producto: product
            });
        }
        else {
            res.status(404).json({
                error: 'Producto no encontrado',
                message: `No existe un producto con el id ${id}`
            });
        }
    }
    catch (error) {
        console.error('Error al eliminar producto:', error);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudo eliminar el producto'
        });
    }
});
exports.deleteItem = deleteItem;
