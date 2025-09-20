import { Sequelize } from 'sequelize';
import path from 'path';

// Configuración para SQLite
const dbConnect = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../database/calcularMercado.db'), // Base de datos en carpeta database
  logging: console.log, // Para ver las consultas SQL en desarrollo
  define: {
    timestamps: true, // Agregar createdAt y updatedAt automáticamente
    underscored: false, // Usar camelCase en lugar de snake_case
  }
});

export default dbConnect;