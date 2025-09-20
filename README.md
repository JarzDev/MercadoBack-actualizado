# 🛒 calcularMercado - Backend API Demo

**Backend de demostración para aplicación de lista de compras inteligente**

Este es un backend desarrollado en Node.js con TypeScript que proporciona una API REST para gestionar productos de una lista de compras. Está diseñado para trabajar junto con un frontend de aplicación móvil desarrollado en Ionic.

## 🚀 Características

- ✅ API REST completa para gestión de productos
- ✅ Base de datos SQLite local
- ✅ Validaciones de datos
- ✅ CORS configurado para frontend Ionic
- ✅ Arquitectura MVC
- ✅ TypeScript para mayor robustez

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **TypeScript** - Tipado estático
- **Sequelize** - ORM para base de datos
- **SQLite** - Base de datos local
- **CORS** - Configuración para frontend

## 📋 Instalación y Uso

### Prerrequisitos
- Node.js (v16 o superior)
- npm

### Instalación
```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Instalar dependencias
npm install

# Compilar TypeScript
npm run build

# Ejecutar en modo producción
npm start

# O ejecutar en modo desarrollo (recomendado)
npm run dev
```

El servidor se ejecutará en: `http://localhost:3002`

## 📊 Base de Datos

La aplicación utiliza SQLite con una base de datos local ubicada en `database/calcularMercado.db`. La tabla `productos` se crea automáticamente al iniciar el servidor.

### Estructura del Modelo Producto:
```javascript
{
  "id": 1,                    // Auto-generado
  "producto": "Nombre",       // String (máx 100 caracteres)
  "precio": 2.50,            // Decimal (10,2)
  "cantidad": 2,             // Integer
  "fecha": "2024-01-15T10:30:00Z", // DateTime
  "listo": false,            // Boolean (comprado/no comprado)
  "createdAt": "2024-01-15T10:30:00Z", // Auto-generado
  "updatedAt": "2024-01-15T10:30:00Z"  // Auto-generado
}
```

## 🔌 API Endpoints

**Base URL:** `http://localhost:3002`

### 🏠 Endpoints Generales

#### Verificar estado del servidor
```
GET /
```
Respuesta de ejemplo:
```json
{
  "message": "calcularMercado Backend API",
  "version": "1.0.0",
  "status": "running"
}
```

#### Health Check
```
GET /api/health
```
Respuesta de ejemplo:
```json
{
  "status": "OK",
  "message": "calcularMercado Backend API funcionando correctamente",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 🛒 Endpoints de Productos

#### Obtener todos los productos
```
GET /api/productos
```
Obtiene lista completa de productos ordenados por fecha de creación (más recientes primero).

#### Obtener producto por ID
```
GET /api/productos/{id}
```
Obtiene un producto específico por su ID.

#### Crear nuevo producto
```
POST /api/productos
Content-Type: application/json

{
  "producto": "Leche",
  "precio": 2.50,
  "cantidad": 2,
  "fecha": "2024-01-15T10:30:00Z"  // Opcional
}
```
**Campos obligatorios:** `producto`, `precio`, `cantidad`

#### Actualizar producto
```
PUT /api/productos/{id}
Content-Type: application/json

{
  "producto": "Leche Deslactosada",
  "precio": 3.00,
  "cantidad": 1,
  "listo": true
}
```
Todos los campos son opcionales, solo se actualizan los enviados.

#### Eliminar producto
```
DELETE /api/productos/{id}
```
Elimina un producto específico.

## 📝 Ejemplos de Uso

### Crear un producto básico:
```json
{
  "producto": "Pan integral",
  "precio": 1.50,
  "cantidad": 3
}
```

### Marcar producto como comprado:
```json
{
  "listo": true
}
```

## ✅ Códigos de Respuesta HTTP

- **200:** Operación exitosa
- **201:** Recurso creado exitosamente
- **400:** Datos incompletos o inválidos
- **404:** Producto no encontrado
- **500:** Error interno del servidor

## 🌐 Configuración CORS

El backend está configurado para aceptar peticiones desde:
- `http://localhost:4200` (Frontend Ionic en desarrollo)
- `http://127.0.0.1:4200`

## 🔧 Scripts Disponibles

- `npm run dev` - Ejecutar en modo desarrollo con recarga automática
- `npm run build` - Compilar TypeScript a JavaScript
- `npm start` - Ejecutar en modo producción (requiere compilar primero)

## 📁 Estructura del Proyecto

```
src/
├── app.ts                 # Punto de entrada de la aplicación
├── config/
│   └── dbConnect.ts       # Configuración de base de datos
├── controllers/
│   └── producto.controller.ts  # Lógica de negocio para productos
├── models/
│   └── productos.ts       # Modelo de datos de productos
├── routes/
│   ├── index.ts          # Rutas principales
│   └── products.ts       # Rutas de productos
└── utils/
    └── errors.handle.ts   # Manejo de errores
```

## 🎯 Uso con Frontend

Este backend está diseñado para trabajar con una aplicación frontend desarrollada en Ionic. El frontend debería ejecutarse en `http://localhost:4200` para aprovechar la configuración CORS preestablecida.

## 📄 Licencia

ISC

---

**Nota:** Este es un proyecto de demostración con fines educativos. Para uso en producción, se recomienda implementar autenticación, validaciones más robustas y una base de datos más escalable. 
