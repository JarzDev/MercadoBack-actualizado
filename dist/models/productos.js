"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dbConnect_1 = __importDefault(require("../config/dbConnect"));
const sequelize_1 = require("sequelize");
const productoModel = dbConnect_1.default.define('productos', {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    producto: {
        type: sequelize_1.DataTypes.STRING(100),
        allowNull: false
    },
    precio: {
        type: sequelize_1.DataTypes.DECIMAL(10, 2), // Para manejar precios con decimales
        allowNull: false
    },
    cantidad: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },
    fecha: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize_1.DataTypes.NOW
    },
    listo: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
}, {
    tableName: 'productos',
    timestamps: true // Habilitar createdAt y updatedAt
});
exports.default = productoModel;
