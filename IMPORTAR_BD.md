# 🗄️ Importar Base de Datos Mercapleno

## 📋 Opción 1: Importar con phpMyAdmin (Recomendado)

### Paso 1: Abrir phpMyAdmin
1. Abre tu navegador
2. Ve a: `http://localhost/phpmyadmin`
3. Inicia sesión (usuario: `root`, sin contraseña)

### Paso 2: Importar el SQL
1. Ve a **Importar** en la barra superior
2. Haz clic en **Seleccionar archivo**
3. Busca: `mercapleno-api.sql`
4. Haz clic en **Importar**
5. ¡Listo! La base de datos se creará automáticamente

---

## 📋 Opción 2: Importar por Terminal (MySQL CLI)

### En PowerShell:
```powershell
cd "c:\Users\legua\Desktop\mercaplenov2-main\Propio - copia"
mysql -u root -p < mercapleno-api.sql
```

Cuando pida contraseña, presiona Enter (sin contraseña por defecto en XAMPP)

---

## ✅ Lo que incluye la Base de Datos

### Tablas creadas:
- ✅ `users` - Usuarios registrados (admin y empleado demo)
- ✅ `productos` - 40 productos de ejemplo en 4 categorías
- ✅ `proveedores` - 10 proveedores con información completa
- ✅ `promociones` - 8 promociones activas
- ✅ `movimientos` - Ejemplo de entradas/salidas de inventario

### Datos iniciales:
```
Admin:
  Email: admin@demo.com
  Password: admin
  Rol: Administrador

Empleado:
  Email: empleado@demo.com
  Password: empleado
  Rol: Empleado
```

### Categorías de productos:
- 📱 Electrónica (10 productos)
- 👕 Ropa (10 productos)
- 🏡 Hogar (10 productos)
- 🎒 Accesorios (10 productos)

---

## 🚀 Después de Importar

### Paso 1: Verifica la importación
```
En phpMyAdmin:
1. Haz clic en base de datos "mercapleno" en la izquierda
2. Deberías ver todas las tablas listadas
```

### Paso 2: Inicia el servidor backend
```powershell
cd "c:\Users\legua\Desktop\mercaplenov2-main\Propio - copia"
node server.js
```

Deberías ver:
```
Mock backend running on http://localhost:4000
API Base URL: http://localhost:4000/api
```

### Paso 3: Prueba la API
Abre en el navegador:
- `http://localhost:4000/api/health` - Estado del servidor
- `http://localhost:4000/api/productos` - Lista de productos

---

## ⚠️ Notas Importantes

### ¿Qué pasa con mi antigua base de datos?
- El archivo `mercapleno-api.sql` crea una base de datos NUEVA
- Tu base de datos antigua NO se elimina
- Si quieres conservar ambas, puedes cambiar el nombre:
  - Antigua: `mercapleno_respaldo`
  - Nueva: `mercapleno`

### ¿Puedo usar mi BD antigua?
- Sí, pero necesitarás modificar la estructura
- Tu tabla `usuarios` debe ser similar a `users`
- Tu tabla `productos` debe tener: `id`, `nombre`, `precio`, `stock`, `categoria`, `descripcion`
- O simplemente usa la nueva e importa después los datos antiguos

### Si no funciona después de importar
1. Verifica que MySQL esté corriendo (`XAMPP Control Panel`)
2. Comprueba en phpMyAdmin que la BD `mercapleno` existe
3. Verifica que tienes el `.env` con las credenciales correctas:
   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=mercapleno
   ```
4. Reinicia el backend: `node server.js`

---

## 📌 Resumen

| Acción | Comando |
|--------|---------|
| **Importar en phpMyAdmin** | Ir a Importar → Seleccionar `mercapleno-api.sql` |
| **Importar en terminal** | `mysql -u root -p < mercapleno-api.sql` |
| **Iniciar servidor** | `node server.js` |
| **Verificar conexión** | `http://localhost:4000/api/health` |

**¡La API ya debería funcionar con los datos importados!** 🎉
