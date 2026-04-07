# 📋 Cambios Realizados - Mercapleno

## 🔄 Historial de Modificaciones

### [6 de Abril 2026] - Integración MySQL y Persistencia de Datos

#### ✅ Backend (`server.js`)
- [x] Agregado soporte para MySQL con `mysql2/promise`
- [x] Configuración de conexión desde variables de entorno (`.env`)
- [x] Función `createDatabaseIfNeeded()` - crea base de datos automáticamente
- [x] Función `initDb()` - inicializa todas las tablas SQL
- [x] Función `queryDb()` - ejecuta queries a la base de datos
- [x] Tabla `users` - almacenamiento de usuarios registrados
- [x] Tabla `productos` - almacenamiento de productos (CRUD completo)
- [x] Tabla `proveedores` - almacenamiento de proveedores (CRUD completo)
- [x] Tabla `promociones` - almacenamiento de promociones (CRUD completo)
- [x] Tabla `movimientos` - registro de movimientos de inventario

#### 🔐 Endpoints de Autenticación (SQL-backed)
- [x] `POST /api/auth/register` - usa tabla `users`
- [x] `POST /api/auth/login` - valida desde base de datos
- [x] `POST /api/auth/verify-email` - implementado
- [x] `POST /api/auth/request-password-reset` - implementado
- [x] `POST /api/auth/reset-password` - implementado

#### 📦 Endpoints de Productos (SQL-backed)
- [x] `GET /api/productos` - lista desde base de datos, retorna `id_productos`
- [x] `POST /api/productos` - inserta en `productos` table
- [x] `GET /api/productos/:id` - obtiene de base de datos
- [x] `PUT /api/productos/:id` - actualiza en base de datos
- [x] `DELETE /api/productos/:id` - elimina de base de datos (persistente)

#### 🛒 Endpoints de Ventas
- [x] `GET /api/sales/products` - filtra por búsqueda, categoría, precio
- [x] `GET /api/sales/categories` - listado de categorías únicas

#### 🤝 Endpoints de Proveedores (SQL-backed)
- [x] `GET /api/proveedores` - lista desde base de datos
- [x] `POST /api/proveedores` - crear proveedor
- [x] `PUT /api/proveedores/:id` - actualizar proveedor
- [x] `DELETE /api/proveedores/:id` - eliminar proveedor

#### 🏷️ Endpoints de Promociones (SQL-backed)
- [x] `GET /api/promociones` - lista desde base de datos
- [x] `POST /api/promociones` - crear promoción
- [x] `PUT /api/promociones/:id` - actualizar promoción
- [x] `DELETE /api/promociones/:id` - eliminar promoción

#### 📊 Endpoints de Movimientos (SQL-backed)
- [x] `GET /api/movimientos` - lista movimientos
- [x] `POST /api/movimientos` - registrar movimiento y actualizar stock
- [x] `PUT /api/movimientos/:id` - actualizar movimiento
- [x] `DELETE /api/movimientos/:id` - eliminar movimiento

#### 📈 Endpoints de Reportes
- [x] `GET /api/reports/dashboard` - métricas de ventas
- [x] `GET /api/reports/sales-by-category` - ventas por categoría
- [x] `GET /api/reports/top-products` - top 5 productos
- [x] `GET /api/reports/monthly-sales` - ventas mensuales
- [x] `GET /api/reports/clients-dashboard` - dashboard de clientes
- [x] `GET /api/reports/clients-ranking` - ranking de clientes
- [x] `GET /api/reports/clients-by-city` - clientes por ciudad
- [x] `GET /api/reports/monthly-new-clients` - nuevos clientes por mes
- [x] `GET /api/reports/clients-lifetime` - valor de vida del cliente
- [x] `GET /api/reports/clients-growth` - crecimiento de clientes

#### 🌐 Endpoints de Salud
- [x] `GET /api/health` - verifica que el servidor esté activo

#### 📊 Seeding Automático
- [x] `seedUsers()` - inserta usuarios demo (`admin@demo.com`, `empleado@demo.com`)
- [x] `seedProducts()` - inserta 40 productos de ejemplo en categorías (Electrónica, Ropa, Hogar, Accesorios)

---

### [6 de Abril 2026] - Correcciones en Frontend

#### 📝 `Lista_productos.jsx`
- [x] Corregida función `fetchProductos()` - ahora maneja `data.products` y `data.data` correctamente
- [x] Corregida eliminación de productos - usa ID numérico consistente
- [x] Al eliminar, el producto se quita del estado y NO reaparece al recargar (persistencia verificada)

---

### [Previo] - Configuración Inicial

#### 🚀 Frontend (`Propio - copia`)
- [x] Creado `app/main.jsx` - punto de entrada de React
- [x] Actualizado `index.html` - referencia a `/app/main.jsx`
- [x] Configurado Vite como bundler
- [x] Setup React Router para navegación

#### 🎨 Estructura de Carpetas
- [x] `app/components/` - componentes reutilizables
- [x] `app/routes/` - páginas de la aplicación
- [x] `app/contexts/` - contextos de autenticación y carrito
- [x] `app/lib/` - utilidades, servicios, configuración
- [x] `app/styles/` - estilos CSS

#### 🔧 Configuración Backend
- [x] Express.js como servidor
- [x] CORS habilitado para frontend
- [x] dotenv para variables de entorno

---

## 📌 Estado Actual

### Base de Datos
- **Motor**: MySQL/MariaDB (XAMPP)
- **Base de Datos**: `mercapleno` (se crea automáticamente)
- **Formato de ID**: `id_productos` en respuestas del frontend
- **Persistencia**: ✅ Confirmada (DELETE, UPDATE, INSERT en base de datos)

### Servidor API
- **Puerto**: 4000
- **Estado**: ✅ Activo y conectado a MySQL
- **Health Check**: `http://localhost:4000/api/health`

### Frontend
- **Framework**: React 19 + Vite
- **Estado del Catálogo**: ✅ Operativo, datos de base de datos
- **Eliminación de Productos**: ✅ Persistente en base de datos

---

## 🔍 Variables de Entorno Necesarias (`.env`)

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=mercapleno
PORT=4000
VITE_API_URL=http://localhost:4000
```

---

## ✨ Características Principales

| Característica | Estado | Descripción |
|---|---|---|
| Autenticación | ✅ SQL | Usuarios registrados en base de datos |
| Productos CRUD | ✅ SQL | Crear, leer, actualizar, eliminar con persistencia |
| Eliminación Persistente | ✅ Verificado | Productos se eliminan de la BD, no reaparecen al recargar |
| Reportes | ✅ Funcionales | Dashboard con estadísticas de ventas y clientes |
| Categorías | ✅ Dinámicas | Obtenidas directamente de la base de datos |
| Stock | ✅ Sincronizado | Actualizado con movimientos de inventario |
| Proveedores | ✅ SQL | CRUD completo con persistencia |
| Promociones | ✅ SQL | CRUD completo con persistencia |

---

## 🚀 Próximas Mejoras (Opcionales)

- [ ] Agregar tabla de `órdenes` para historial de compras
- [ ] Implementar `orders` table en SQL
- [ ] Validaciones adicionales en el backend
- [ ] Manejo de errores mejorado en frontend
- [ ] Paginación en listados grandes
- [ ] Búsqueda avanzada con filtros
- [ ] Exportación de reportes (PDF/Excel)
- [ ] Autenticación con JWT tokens

---

**Última actualización**: 6 de Abril 2026 - 14:30  
**Versión**: 1.0  
**Estado**: 🟢 Listo para presentar
