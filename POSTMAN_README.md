# Colección de Postman para APIs de Mercapleno

Esta colección contiene todas las requests necesarias para probar las APIs del sistema Mercapleno.

## 📋 Requisitos Previos

1. **Servidor Backend**: Asegúrate de que el servidor backend esté ejecutándose en `http://localhost:4000`
   ```bash
   cd backend-express
   npm start
   ```

2. **Base de Datos**: El servidor usa MySQL. Asegúrate de tener MySQL corriendo y configurado.

3. **Postman**: Importa la colección `Mercapleno_Postman_Collection.json` en Postman.

## 🔧 Configuración en Postman

### Variables de Entorno
La colección incluye estas variables:
- `baseUrl`: `http://localhost:4000/api` (URL base de las APIs)
- `token`: Se establece automáticamente después del login exitoso

### Cómo Usar

1. **Importar la Colección**:
   - Abre Postman
   - Click en "Import" > "File"
   - Selecciona `Mercapleno_Postman_Collection.json`

2. **Ejecutar Tests**:
   - Comienza con el folder "Health Check" para verificar que el servidor funciona
   - Luego prueba "Authentication" > "Login" con las credenciales de admin
   - El token se guardará automáticamente para requests posteriores

## 📁 Estructura de la Colección

### Health Check
- **Check Server Health**: Verifica que el servidor esté funcionando

### Authentication
- **Register User**: Registrar nuevo usuario
- **Login**: Iniciar sesión (guarda token automáticamente)
- **Verify Email**: Verificar email
- **Request Password Reset**: Solicitar reset de contraseña
- **Reset Password**: Resetear contraseña

### Admin Users
- **Get All Users**: Obtener todos los usuarios
- **Create User**: Crear nuevo usuario
- **Update User**: Actualizar usuario existente
- **Delete User**: Eliminar usuario

### Products
- **Get All Products**: Obtener todos los productos
- **Create Product**: Crear nuevo producto
- **Get Product by ID**: Obtener producto específico
- **Update Product**: Actualizar producto
- **Delete Product**: Eliminar producto

### Sales
- **Get Products for Sale**: Obtener productos para venta (con filtros)
- **Get Categories**: Obtener categorías disponibles
- **Create Order**: Crear nueva orden de venta

### Suppliers
- **Get All Suppliers**: Obtener todos los proveedores
- **Create Supplier**: Crear nuevo proveedor
- **Update Supplier**: Actualizar proveedor
- **Delete Supplier**: Eliminar proveedor

### Promotions
- **Get All Promotions**: Obtener todas las promociones
- **Create Promotion**: Crear nueva promoción
- **Update Promotion**: Actualizar promoción
- **Delete Promotion**: Eliminar promoción

### Inventory Movements
- **Get All Movements**: Obtener todos los movimientos de inventario
- **Create Movement**: Crear nuevo movimiento
- **Update Movement**: Actualizar movimiento
- **Delete Movement**: Eliminar movimiento

### Reports
- **Dashboard Summary**: Resumen general del dashboard
- **Sales by Category**: Ventas por categoría
- **Top Products**: Productos más vendidos
- **Monthly Sales**: Ventas mensuales
- **Clients Dashboard**: Dashboard de clientes
- **Clients Ranking**: Ranking de clientes
- **Clients by City**: Clientes por ciudad
- **Monthly New Clients**: Nuevos clientes mensuales
- **Clients Lifetime Value**: Valor de vida de clientes
- **Clients Growth**: Crecimiento de clientes

## 🔐 Autenticación

Algunos endpoints requieren autenticación. El token JWT se obtiene del login y se incluye automáticamente en los headers de requests posteriores.

## 📊 Ejemplos de Uso

### Login y Obtener Token
1. Ejecuta "Authentication" > "Login" con:
   ```json
   {
     "email": "admin@demo.com",
     "password": "admin"
   }
   ```
2. El token se guardará en la variable `token`

### Crear un Producto
1. Asegúrate de tener token válido
2. Ejecuta "Products" > "Create Product" con datos de ejemplo

### Crear una Orden
1. Ejecuta "Sales" > "Create Order" con:
   ```json
   {
     "items": [
       {
         "id": 1,
         "qty": 2,
         "precio": 3500
       }
     ],
     "total": 7000,
     "cliente_id": 1
   }
   ```

## 🚀 Próximos Pasos

- Verifica que todas las requests funcionen correctamente
- Prueba diferentes escenarios (errores, validaciones)
- Usa los datos de respuesta para requests posteriores
- Revisa los reportes para validar datos de negocio

## 📝 Notas

- Los IDs en los ejemplos pueden necesitar ajustarse según los datos reales
- Algunos endpoints pueden requerir datos específicos de tu base de datos
- Las imágenes usan URLs de Unsplash como placeholders