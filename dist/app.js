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
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = require("./routes");
const dbConnect_1 = __importDefault(require("./config/dbConnect"));
const PORT = process.env.PORT || 3101;
const app = (0, express_1.default)();
// Configuración de CORS específica para el frontend
const corsOptions = {
    origin: ['http://localhost:4200', 'http://127.0.0.1:4200'], // URL del frontend Ionic
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};
app.use((0, cors_1.default)(corsOptions));
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true }));
// Ruta de prueba
app.get('/', (req, res) => {
    res.json({
        message: 'calcularMercado Backend API',
        version: '1.0.0',
        status: 'running'
    });
});
// Rutas de la API
app.use('/api', routes_1.router);
// Inicialización de la base de datos
const dbConnection = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield dbConnect_1.default.authenticate();
        console.log('✅ Conexión a SQLite establecida correctamente');
        // Sincronizar modelos (crear tablas si no existen)
        yield dbConnect_1.default.sync({ force: false }); // force: false para no eliminar datos existentes
        console.log('✅ Modelos sincronizados con la base de datos');
    }
    catch (error) {
        console.error('❌ Error conectando a la base de datos:', error);
        process.exit(1);
    }
});
// Inicializar base de datos y luego el servidor
dbConnection().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
        console.log(`📊 Base de datos SQLite: database/calcularMercado.db`);
        console.log(`🌐 Frontend esperado en: http://localhost:4200`);
    });
});
