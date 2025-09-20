"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const path_1 = __importDefault(require("path"));
// Configuración para SQLite
const dbConnect = new sequelize_1.Sequelize({
    dialect: 'sqlite',
    storage: path_1.default.join(__dirname, '../../database/calcularMercado.db'), // Base de datos en carpeta database
    logging: console.log, // Para ver las consultas SQL en desarrollo
    define: {
        timestamps: true, // Agregar createdAt y updatedAt automáticamente
        underscored: false, // Usar camelCase en lugar de snake_case
    }
});
exports.default = dbConnect;
