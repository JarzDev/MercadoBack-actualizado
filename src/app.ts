import "dotenv/config";
import express from "express";
import cors from "cors";
import { router } from "./routes";
import db from "./config/dbConnect";

const PORT = process.env.PORT || 3101;
const app = express();

// Configuración de CORS específica para el frontend
const corsOptions = {
    origin: ['http://localhost:4200', 'http://127.0.0.1:4200'], // URL del frontend Ionic
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({
        message: 'calcularMercado Backend API',
        version: '1.0.0',
        status: 'running'
    });
});

// Rutas de la API
app.use('/api', router);

// Inicialización de la base de datos
const dbConnection = async () => {
    try {
        await db.authenticate();
        console.log('✅ Conexión a SQLite establecida correctamente');
        
        // Sincronizar modelos (crear tablas si no existen)
        await db.sync({ force: false }); // force: false para no eliminar datos existentes
        console.log('✅ Modelos sincronizados con la base de datos');
        
    } catch (error) {
        console.error('❌ Error conectando a la base de datos:', error);
        process.exit(1);
    }
};

// Inicializar base de datos y luego el servidor
dbConnection().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
        console.log(`📊 Base de datos SQLite: database/calcularMercado.db`);
        console.log(`🌐 Frontend esperado en: http://localhost:4200`);
    });
});