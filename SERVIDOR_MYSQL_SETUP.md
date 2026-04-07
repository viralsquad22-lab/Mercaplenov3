# Servidor Backend Conectado a MySQL

## ✅ Cambios Realizados

El `server.js` ahora está **conectado a la base de datos MySQL** y puede:
- ✅ Leer productos desde la BD
- ✅ Crear nuevos productos
- ✅ Actualizar productos
- ✅ Eliminar productos
- ✅ Filtrar por categoría, búsqueda y precio

## 📦 Instalaciones Realizadas

```bash
npm install mysql2    # Driver MySQL
npm install dotenv    # Variables de entorno
```

## ⚙️ Configuración

Archivo `.env` actualizado:
```
VITE_API_URL=http://localhost:3001
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=mercapleno
```

**Cambia `DB_PASSWORD` si tu BD tiene contraseña.**

## 🚀 Iniciar el Servidor

```bash
cd "Propio - copia"
npm run backend
# o directamente:
node server.js
```

Server corre en: `http://localhost:3001`

## 📡 Endpoints Disponibles

### Health Check
- `GET /api/health` - Verifica conexión a BD

### Productos (CRUD)
- `GET /api/productos` - Listar todos
- `GET /api/productos/:id` - Obtener uno
- `POST /api/productos` - Crear nuevo
- `PUT /api/productos/:id` - Actualizar
- `DELETE /api/productos/:id` - Eliminar

### Catálogo (Sales)
- `GET /api/sales/products` - Con filtros (search, category, precioMin, precioMax)
- `GET /api/sales/categories` - Listar categorías

## 📝 Ejemplo: Agregar Producto

```bash
curl -X POST http://localhost:3001/api/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Producto Nuevo",
    "precio": 50000,
    "stock": 10,
    "categoria": "Electrónica",
    "descripcion": "Un nuevo producto"
  }'
```

## 🎯 Estado Actual

- **10+ productos** en catálogo desde BD
- **Filtros funcionales** (búsqueda, categoría, precio)
- **Carrito de compras** conectado
- **Datos persistentes** en MySQL

## ⚠️ Notas Importantes

1. **BD debe estar corriendo** en localhost:3306
2. **Base de datos "mercapleno"** debe existir
3. Si hay error de conexión, verifica:
   - MySQL está corriendo
   - Credenciales en `.env` son correctas
   - Base de datos existe

## 🔄 Siguiente Paso

Para usar con el frontend:
1. Inicia el servidor: `npm run backend`
2. En otra terminal: `npm run dev`
3. Frontend se conectará al puerto 3001 automáticamente
