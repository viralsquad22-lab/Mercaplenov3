# 📖 Explicación de la Arquitectura del Proyecto "Mercapleno"

Este documento es una guía estructurada para entender cómo funciona internamente el código de tu proyecto bajo la nueva arquitectura limpia. 

El proyecto funciona usando un patrón de **Cliente-Servidor (Frontend y Backend separados)** administrado desde una única carpeta raíz conocida técnica e industrialmente como un **Monorepo**.

---

## 1. 🏗️ Estructura Global (El Monorepo)
En la carpeta raíz (`mercaplenov2-main`) tienes el núcleo que orquesta todo:

- **`package.json`**: Aquí se encuentra el script maestro `npm run dev`. Su única función es usar la librería `concurrently` para despertar, al mismo tiempo, el servidor Backend en un proceso y el servidor Frontend en otro.
- **`Archivos .sql` y `Guías`**: Respaldos de tu base de datos y comandos de configuración inicial para MySQL.

---

## 2. 🖥️ El Frontend (React + Vite)
**Ubicación:** Carpeta `/frontend`

Es la interfaz visual con la que interactúan los clientes, administradores y empleados. Está construida usando **React** para los componentes dinámicos y **Vite** como empaquetador (haciéndolo ultra rápido).

**Archivos y Carpetas Clave:**
*   **`vite.config.js`**: Le dice a Vite cómo debe iniciar. Aquí configuramos el puerto de desarrollo (usualmente `5173`) y las reglas de integración.
*   **`.env`**: Archivo de variables de entorno del Frontend. Guarda la ruta `VITE_API_URL` (hacia `http://localhost:4000`), diciéndole a React a dónde enviar las peticiones de red.
*   **`/app/App.jsx`**: Es el **sistema nervioso central del Frontend**. Allí se definen **TODAS las rutas** de la aplicación usando React Router. Dependiendo del rol, restringe quién puede ver qué pantalla (Ej: `/catalogo` para usuarios, `/sales-dashboard` para Admin).
*   **`/app/contexts/`**: Contiene la "Memoria Local" de la app.
    *   `AuthContext`: Guarda la sesión de quién inició sesión para no tener que preguntárselo en cada pantalla.
    *   `CartContext`: Mantiene guardado lo que el usuario va agregando al carrito de compras de manera reactiva.
*   **`/app/routes/`**: Aquí viven las pantallas principales. Cada archivo aquí es una página o modulo completo independiente (ej. `Catalogo.jsx`, `Inventario.jsx`).
*   **`/app/components/`**: Los fragmentos visuales más pequeños y reusables como botones, modales, barras de navegación (`Header`).

---

## 3. ⚙️ El Backend (Node.js + Express)
**Ubicación:** Carpeta `/backend-express`

Es el cerebro del sistema y el encargado de conectarse con la Base de Datos MySQL. Toda interacción segura pasa por aquí a través de **APIs REST**.

**Archivos Clave:**
*   **`server.js` (o `server_new.js`)**: Es el punto de entrada lógico. Aquí conviven:
    *   **Configuración de Express:** Monta el servidor web en el puerto `4000`.
    *   **CORS:** Un escudo de seguridad que permite autorizar peticiones específicas que provengan sólo del Frontend local.
    *   **Endpoints (Rutas API):** Las instrucciones específicas donde el backend espera peticiones. (Ej: `GET /api/health`, `POST /api/login`, `GET /api/productos`). Cada vez que el frontend solicita algo a una de estas URLs, el servidor ejecuta una consulta y devuelve la información.
*   **`.env`**: Archivo crítico e invisible. Contiene las llaves maestras para la Base de Datos (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`). Si esto no coincide con tu XAMPP o MySQL Local, la API no devuelve datos de los productos ni permite conexiones.
*   **Conexión a MySQL (`mysql2`)**: Dentro del código del servidor, verás instrucciones SQL incrustadas `SELECT * FROM...`, las cuales son ejecutadas de manera asíncrona mediante el pool de conexiones a tu base de datos `mercapleno`.

---

## 🔄 El Flujo de Comunicación
Para ilustrar cómo se mueve la información, imaginemos que el cliente entra al catálogo:
1. El usuario abre el navegador y React pinta visualmente la pantalla usando `/app/routes/Catalogo.jsx`.
2. Ese componente de React en su inicio (`useEffect`) realiza una **Petición HTTP** a `http://localhost:4000/api/productos`.
3. La petición viaja de la carpeta `/frontend` y llega al archivo `server.js` en la carpeta `/backend-express`.
4. El `server.js` recibe la orden, abre la conexión a MySQL e inyecta un comando como `SELECT * FROM productos WHERE inventario > 0`.
5. MySQL en tu PC entrega los datos en formato de tabla. El `server.js` lo envuelve en formato `.JSON` y lo devuelve al Frontend por la misma vía.
6. React recibe el formato `.JSON`, lo procesa y genera automáticamente todas las tarjetitas visuales con foto y precio de los productos en tu pantalla.

---

> [!NOTE] 
> Esta arquitectura está preparada para escalar. Al estar separadas las bases de forma limpia, este mismo Frontend podría, el día de mañana, apuntar a tu nueva futura API construida en **NestJS** simplemente modificando qué servidor es el que responde a las peticiones API sin tener que tocar el ecosistema de Vite en lo más mínimo.
