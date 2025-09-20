import { Request, Response } from "express";
import { handleError } from "../utils/errors.handle";
import productoModel from "../models/productos";

const getItems = async (req: Request, res: Response) => {
    try {
        const productos = await productoModel.findAll({
            order: [['createdAt', 'DESC']] // Ordenar por fecha de creación, más reciente primero
        });
        res.json(productos);
    } catch (e: any) {
        console.error('Error al obtener productos:', e);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudieron obtener los productos'
        });
    }
};
const getItem = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await productoModel.findByPk(id);

        if (product) {
            res.json(product);
        } else {
            res.status(404).json({
                error: 'Producto no encontrado',
                message: `No existe un producto con el id ${id}`
            });
        }
    } catch (e: any) {
        console.error('Error al obtener producto:', e);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudo obtener el producto'
        });
    }
};

const getItemsByuserId=async(req:Request, res:Response)=>{
    const {id} = req.params;    
    const product =  await productoModel.findAll({where:{user_id:id}});

   if(product){
    res.json(product)
    }else{
        res.status(404).json({
            msg: `No existe un producto con el id ${id}`
        })
    }
}

const postItem = async (req: Request, res: Response) => {
    try {
        const { producto, precio, cantidad, fecha } = req.body;

        // Validaciones básicas
        if (!producto || !precio || !cantidad) {
            return res.status(400).json({
                error: 'Datos incompletos',
                message: 'Los campos producto, precio y cantidad son obligatorios'
            });
        }

        const nuevoProducto = await productoModel.create({
            producto,
            precio: parseFloat(precio),
            cantidad: parseInt(cantidad),
            fecha: fecha ? new Date(fecha) : new Date(),
            listo: false
        });

        res.status(201).json(nuevoProducto);
    } catch (error: any) {
        console.error('Error al crear producto:', error);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudo crear el producto'
        });
    }
};
const putItem = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { producto, precio, cantidad, listo } = req.body;

        const product = await productoModel.findByPk(id);

        if (product) {
            await product.update({
                producto: producto || product.get('producto'),
                precio: precio ? parseFloat(precio) : product.get('precio'),
                cantidad: cantidad ? parseInt(cantidad) : product.get('cantidad'),
                listo: listo !== undefined ? listo : product.get('listo')
            });

            res.json(product);
        } else {
            res.status(404).json({
                error: 'Producto no encontrado',
                message: `No existe un producto con el id ${id}`
            });
        }
    } catch (error: any) {
        console.error('Error al actualizar producto:', error);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudo actualizar el producto'
        });
    }
};
const deleteItem = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await productoModel.findByPk(id);

        if (product) {
            await product.destroy();
            res.json({
                message: 'Producto eliminado exitosamente',
                producto: product
            });
        } else {
            res.status(404).json({
                error: 'Producto no encontrado',
                message: `No existe un producto con el id ${id}`
            });
        }
    } catch (error: any) {
        console.error('Error al eliminar producto:', error);
        res.status(500).json({
            error: 'Error interno del servidor',
            message: 'No se pudo eliminar el producto'
        });
    }
};

export  { getItems, getItem, postItem, putItem, deleteItem, getItemsByuserId }

