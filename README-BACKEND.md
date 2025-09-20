# calcularMercado Backend API

Backend API para la aplicación calcularMercado desarrollado con Node.js, Express, TypeScript y SQLite.

## 🚀 Características

- **Base de datos**: SQLite (archivo local)
- **ORM**: Sequelize
- **Lenguaje**: TypeScript
- **Framework**: Express.js
- **CORS**: Configurado para frontend en puerto 4200

## 📦 Instalación

1. **Navegar al directorio del backend**:
```bash
cd MercadoBack-main/MercadoBack-main
```

2. **Instalar dependencias**:
```bash
npm install
```

3. **Crear archivo de configuración** (opcional):
```bash
cp env.example .env
```

## 🏃‍♂️ Ejecutar el Servidor

### Modo Desarrollo
```bash
npm run dev
```

### Modo Producción
```bash
npm run build
npm start
```

## 📊 Base de Datos

- **Tipo**: SQLite
- **Ubicación**: `database/calcularMercado.db`
- **Auto-creación**: Se crea automáticamente al iniciar el servidor
- **Tablas**: Se crean automáticamente usando Sequelize

## 🛠 API Endpoints

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/productos` | Obtener todos los productos |
| GET | `/api/productos/:id` | Obtener producto por ID |
| POST | `/api/productos` | Crear nuevo producto |
| PUT | `/api/productos/:id` | Actualizar producto |
| DELETE | `/api/productos/:id` | Eliminar producto |

### Utilidad

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Estado del servidor |
| GET | `/api/health` | Health check |

## 📝 Ejemplo de Producto

```json
{
  "id": 1,
  "producto": "Leche Entera 1L",
  "precio": 1200.00,
  "cantidad": 2,
  "listo": false,
  "fecha": "2024-01-15T10:30:00.000Z",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## 🔧 Configuración

### Variables de Entorno

- `PORT`: Puerto del servidor (default: 3101)
- `NODE_ENV`: Entorno de ejecución
- `FRONTEND_URL`: URL del frontend para CORS

### CORS

Configurado para aceptar conexiones desde:
- `http://localhost:4200`
- `http://127.0.0.1:4200`

## 🗂 Estructura del Proyecto

```
MercadoBack-main/
├── src/
│   ├── config/
│   │   └── dbConnect.ts      # Configuración SQLite
│   ├── controllers/
│   │   └── producto.controller.ts
│   ├── models/
│   │   └── productos.ts      # Modelo de productos
│   ├── routes/
│   │   ├── index.ts
│   │   └── products.ts
│   └── app.ts               # Aplicación principal
├── database/                # Base de datos SQLite (auto-creada)
├── package.json
└── tsconfig.json
```

## 🔄 Conexión con Frontend

El backend está configurado para trabajar con el frontend de Ionic que corre en `http://localhost:4200`.

### URLs del Backend:
- **Desarrollo**: `http://localhost:3101`
- **API Base**: `http://localhost:3101/api`
- **Productos**: `http://localhost:3101/api/productos`

## 📋 Scripts Disponibles

- `npm run dev`: Ejecutar en modo desarrollo con nodemon
- `npm run build`: Compilar TypeScript a JavaScript
- `npm start`: Ejecutar versión compilada

## 🐛 Debugging

El servidor muestra logs detallados incluyendo:
- Consultas SQL ejecutadas
- Errores de base de datos
- Estado de conexiones CORS

## 📄 Licencia

Este proyecto es parte de calcularMercado y está bajo la misma licencia del proyecto principal.
