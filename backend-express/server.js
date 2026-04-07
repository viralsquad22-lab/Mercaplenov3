import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mysql from "mysql2/promise";

dotenv.config();

const DB_HOST = process.env.DB_HOST || "localhost";
const DB_PORT = Number(process.env.DB_PORT || 3306);
const DB_USER = process.env.DB_USER || "root";
const DB_PASSWORD = process.env.DB_PASSWORD || "";
const DB_NAME = process.env.DB_NAME || "mercapleno";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

async function createDatabaseIfNeeded() {
  const initPool = mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 1,
  });

  await initPool.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
  await initPool.end();
}

const dbPool = mysql.createPool({
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function queryDb(sql, params = []) {
  const [rows] = await dbPool.execute(sql, params);
  return rows;
}

async function initDb() {
  await createDatabaseIfNeeded();

  await queryDb(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nombre VARCHAR(100) NOT NULL,
      apellido VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      direccion VARCHAR(255),
      fecha_nacimiento DATE,
      id_tipo_identificacion INT,
      numero_identificacion VARCHAR(100),
      id_rol INT NOT NULL DEFAULT 3,
      token VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await queryDb(`
    CREATE TABLE IF NOT EXISTS productos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nombre VARCHAR(255) NOT NULL,
      precio DECIMAL(15,2) NOT NULL DEFAULT 0,
      stock INT NOT NULL DEFAULT 0,
      categoria VARCHAR(100),
      descripcion TEXT,
      estado VARCHAR(50) DEFAULT 'Disponible',
      imagen VARCHAR(255),
      id_categoria INT,
      id_proveedor INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await queryDb(`
    CREATE TABLE IF NOT EXISTS proveedores (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nombre VARCHAR(255) NOT NULL,
      email VARCHAR(255),
      telefono VARCHAR(50),
      ciudad VARCHAR(100),
      productos INT NOT NULL DEFAULT 0,
      estado VARCHAR(50) DEFAULT 'activo',
      contacto VARCHAR(255),
      tipo VARCHAR(100),
      fechaRegistro DATE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await queryDb(`
    CREATE TABLE IF NOT EXISTS promociones (
      id INT AUTO_INCREMENT PRIMARY KEY,
      codigo VARCHAR(100) NOT NULL,
      descripcion TEXT,
      descuento DECIMAL(15,2) DEFAULT 0,
      tipo VARCHAR(50),
      estado VARCHAR(50) DEFAULT 'activo',
      fechaInicio DATE,
      fechaFin DATE,
      productosAplicables TEXT,
      usos INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await queryDb(`
    CREATE TABLE IF NOT EXISTS movimientos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      productoId INT,
      tipo VARCHAR(50),
      cantidad INT,
      origen VARCHAR(255),
      fecha DATE,
      nota TEXT,
      usuario VARCHAR(255),
      referencia VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await queryDb(`
    CREATE TABLE IF NOT EXISTS ordenes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      cliente_id INT NOT NULL,
      total DECIMAL(15,2) NOT NULL DEFAULT 0,
      estado VARCHAR(50) DEFAULT 'completado',
      fecha DATE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await queryDb(`
    CREATE TABLE IF NOT EXISTS orden_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      orden_id INT NOT NULL,
      producto_id INT NOT NULL,
      cantidad INT NOT NULL,
      precio_unitario DECIMAL(15,2) NOT NULL DEFAULT 0
    )
  `);

  await seedUsers();
  await seedProducts();
}

async function seedUsers() {
  const rows = await queryDb("SELECT COUNT(*) AS count FROM users");
  if (rows[0].count === 0) {
    const initialUsers = [
      { nombre: "Admin", apellido: "Demo", email: "admin@demo.com", password: "admin", id_rol: 1 },
      { nombre: "Empleado", apellido: "Demo", email: "empleado@demo.com", password: "empleado", id_rol: 2 },
    ];

    for (const user of initialUsers) {
      await queryDb(
        `INSERT INTO users (nombre, apellido, email, password, id_rol, token) VALUES (?, ?, ?, ?, ?, ?)`,
        [user.nombre, user.apellido, user.email, user.password, user.id_rol, createToken()]
      );
    }
  }
}

async function seedProducts() {
  const rows = await queryDb("SELECT COUNT(*) AS count FROM productos");
  if (rows[0].count === 0) {
    // Sin mock products inicial.
  }
}

// Helpers
function createToken() {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}

function sendJson(res, data) {
  return res.json({ success: true, ...data });
}

function sendError(res, message, status = 400) {
  return res.status(status).json({ success: false, message });
}


// Auth
app.post("/api/auth/register", async (req, res) => {
  const {
    nombre,
    apellido,
    email,
    password,
    direccion,
    fecha_nacimiento,
    id_tipo_identificacion,
    numero_identificacion,
  } = req.body;

  if (!nombre || !apellido || !email || !password) {
    return sendError(res, "Datos incompletos para registrar.");
  }

  try {
    const existingUsers = await queryDb("SELECT id FROM users WHERE email = ? LIMIT 1", [email]);
    if (existingUsers.length > 0) {
      return sendError(res, "El correo ya está registrado.");
    }

    const token = createToken();
    const result = await queryDb(
      `INSERT INTO users (nombre, apellido, email, password, direccion, fecha_nacimiento, id_tipo_identificacion, numero_identificacion, id_rol, token)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nombre,
        apellido,
        email,
        password,
        direccion || null,
        fecha_nacimiento || null,
        id_tipo_identificacion || null,
        numero_identificacion || null,
        3,
        token,
      ]
    );

    const newUser = {
      id: result.insertId,
      nombre,
      apellido,
      email,
      direccion: direccion || null,
      fecha_nacimiento: fecha_nacimiento || null,
      id_tipo_identificacion: id_tipo_identificacion || null,
      numero_identificacion: numero_identificacion || null,
      id_rol: 3,
      token,
    };

    return sendJson(res, {
      message: "Registro exitoso. Revisa tu correo para el codigo.",
      user: newUser,
      token,
    });
  } catch (error) {
    console.error("Error en /api/auth/register:", error);
    return sendError(res, "Error al registrar usuario.", 500);
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendError(res, "Email y contraseña son obligatorios.", 400);
  }

  try {
    const usersFound = await queryDb(
      "SELECT id, nombre, apellido, email, id_rol, token FROM users WHERE email = ? AND password = ? LIMIT 1",
      [email, password]
    );

    const user = usersFound[0];
    if (!user) {
      return sendError(res, "Credenciales incorrectas", 401);
    }

    return sendJson(res, {
      message: "Login exitoso",
      user,
      token: user.token,
    });
  } catch (error) {
    console.error("Error en /api/auth/login:", error);
    return sendError(res, "Error al autenticar usuario.", 500);
  }
});

app.post("/api/auth/verify-email", (req, res) => {
  return sendJson(res, { message: "Email verificado." });
});

app.post("/api/auth/request-password-reset", (req, res) => {
  return sendJson(res, { message: "Se ha enviado el código al correo." });
});

app.post("/api/auth/reset-password", (req, res) => {
  return sendJson(res, { message: "Contraseña restablecida." });
});

<<<<<<< HEAD
// ENDPOINTS CRUD - ADMIN USERS
app.get("/api/admin/users", async (req, res) => {
  try {
    const rows = await queryDb("SELECT id, nombre, apellido, email, direccion, fecha_nacimiento, id_tipo_identificacion, numero_identificacion, id_rol, created_at FROM users ORDER BY id DESC");
    return sendJson(res, { usuarios: rows });
  } catch (error) {
    console.error("Error en GET /api/admin/users:", error);
    return sendError(res, "Error al obtener usuarios.", 500);
  }
});

app.post("/api/admin/users", async (req, res) => {
  const { nombre, apellido, email, password, direccion, fecha_nacimiento, id_tipo_identificacion, numero_identificacion, id_rol } = req.body;
  
  if (!nombre || !apellido || !email || !password) {
    return sendError(res, "Datos obligatorios incompletos (nombre, apellido, email, password).", 400);
  }

  try {
    const existing = await queryDb("SELECT id FROM users WHERE email = ? LIMIT 1", [email]);
    if (existing.length > 0) return sendError(res, "El correo ya está registrado.", 400);

    const result = await queryDb(
      `INSERT INTO users (nombre, apellido, email, password, direccion, fecha_nacimiento, id_tipo_identificacion, numero_identificacion, id_rol, token)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nombre, apellido, email, password, direccion || null, fecha_nacimiento || null, id_tipo_identificacion || null, numero_identificacion || null, id_rol || 3, createToken()]
    );
    return sendJson(res, { message: "Usuario creado exitosamente", data: { id: result.insertId } });
  } catch (error) {
    console.error("Error en POST /api/admin/users:", error);
    return sendError(res, "Error al crear usuario.", 500);
  }
});

app.put("/api/admin/users/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { nombre, apellido, email, password, direccion, fecha_nacimiento, id_tipo_identificacion, numero_identificacion, id_rol } = req.body;

  try {
    const users = await queryDb("SELECT * FROM users WHERE id = ? LIMIT 1", [id]);
    if (users.length === 0) return sendError(res, "Usuario no encontrado.", 404);
    
    const user = users[0];
    const updatePassword = password ? password : user.password; // if password arrives empty, don't update it

    await queryDb(
      `UPDATE users SET nombre = ?, apellido = ?, email = ?, password = ?, direccion = ?, fecha_nacimiento = ?, id_tipo_identificacion = ?, numero_identificacion = ?, id_rol = ? WHERE id = ?`,
      [
        nombre ?? user.nombre, 
        apellido ?? user.apellido, 
        email ?? user.email, 
        updatePassword,
        direccion !== undefined ? direccion : user.direccion, 
        fecha_nacimiento !== undefined ? fecha_nacimiento : user.fecha_nacimiento, 
        id_tipo_identificacion !== undefined ? id_tipo_identificacion : user.id_tipo_identificacion, 
        numero_identificacion !== undefined ? numero_identificacion : user.numero_identificacion, 
        id_rol ?? user.id_rol, 
        id
      ]
    );

    return sendJson(res, { message: "Usuario actualizado." });
  } catch (error) {
    console.error("Error en PUT /api/admin/users/:id:", error);
    return sendError(res, "Error al actualizar usuario.", 500);
  }
});

app.delete("/api/admin/users/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  try {
    const users = await queryDb("SELECT * FROM users WHERE id = ? LIMIT 1", [id]);
    if (users.length === 0) return sendError(res, "Usuario no encontrado.", 404);

    await queryDb("DELETE FROM users WHERE id = ?", [id]);
    return sendJson(res, { message: "Usuario eliminado." });
  } catch (error) {
    console.error("Error en DELETE /api/admin/users/:id:", error);
    return sendError(res, "Error al eliminar usuario.", 500);
  }
});

=======
>>>>>>> 5967deb883b21e288aeaf9f1a8fa0591b1892be1
// ENDPOINTS CRUD - PROVEEDORES
app.get("/api/proveedores", async (req, res) => {
  try {
    const rows = await queryDb("SELECT * FROM proveedores ORDER BY id");
    return sendJson(res, { data: rows });
  } catch (error) {
    console.error("Error en GET /api/proveedores:", error);
    return sendError(res, "Error al obtener proveedores.", 500);
  }
});

app.post("/api/proveedores", async (req, res) => {
  const { nombre, email, telefono, ciudad, contacto, tipo } = req.body;
  if (!nombre) return sendError(res, "Nombre de proveedor requerido.");

  try {
    const result = await queryDb(
      `INSERT INTO proveedores (nombre, email, telefono, ciudad, productos, estado, contacto, tipo, fechaRegistro)
       VALUES (?, ?, ?, ?, 0, 'activo', ?, ?, ?)`,
      [
        nombre,
        email || null,
        telefono || null,
        ciudad || null,
        contacto || null,
        tipo || null,
        new Date().toISOString().split("T")[0],
      ]
    );

    const newProveedor = {
      id: result.insertId,
      nombre,
      email: email || null,
      telefono: telefono || null,
      ciudad: ciudad || null,
      productos: 0,
      estado: "activo",
      contacto: contacto || null,
      tipo: tipo || null,
      fechaRegistro: new Date().toISOString().split("T")[0],
    };

    return sendJson(res, { message: "Proveedor creado exitosamente", data: newProveedor });
  } catch (error) {
    console.error("Error en POST /api/proveedores:", error);
    return sendError(res, "Error al crear proveedor.", 500);
  }
});

app.put("/api/proveedores/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { nombre, email, telefono, ciudad, contacto, tipo, estado, productos } = req.body;

  try {
    const proveedor = await queryDb("SELECT * FROM proveedores WHERE id = ? LIMIT 1", [id]);
    if (proveedor.length === 0) return sendError(res, "Proveedor no encontrado", 404);

    const updated = {
      nombre: nombre ?? proveedor[0].nombre,
      email: email ?? proveedor[0].email,
      telefono: telefono ?? proveedor[0].telefono,
      ciudad: ciudad ?? proveedor[0].ciudad,
      contacto: contacto ?? proveedor[0].contacto,
      tipo: tipo ?? proveedor[0].tipo,
      estado: estado ?? proveedor[0].estado,
      productos: productos !== undefined ? productos : proveedor[0].productos,
    };

    await queryDb(
      `UPDATE proveedores SET nombre = ?, email = ?, telefono = ?, ciudad = ?, contacto = ?, tipo = ?, estado = ?, productos = ? WHERE id = ?`,
      [
        updated.nombre,
        updated.email,
        updated.telefono,
        updated.ciudad,
        updated.contacto,
        updated.tipo,
        updated.estado,
        updated.productos,
        id,
      ]
    );

    return sendJson(res, { message: "Proveedor actualizado exitosamente", data: { id, ...updated } });
  } catch (error) {
    console.error("Error en PUT /api/proveedores/:id:", error);
    return sendError(res, "Error al actualizar proveedor.", 500);
  }
});

app.delete("/api/proveedores/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);

  try {
    const proveedor = await queryDb("SELECT * FROM proveedores WHERE id = ? LIMIT 1", [id]);
    if (proveedor.length === 0) return sendError(res, "Proveedor no encontrado", 404);

    await queryDb("DELETE FROM proveedores WHERE id = ?", [id]);
    return sendJson(res, { message: "Proveedor eliminado exitosamente", data: proveedor[0] });
  } catch (error) {
    console.error("Error en DELETE /api/proveedores/:id:", error);
    return sendError(res, "Error al eliminar proveedor.", 500);
  }
});

// ENDPOINTS CRUD - PROMOCIONES
app.get("/api/promociones", async (req, res) => {
  try {
    const rows = await queryDb("SELECT * FROM promociones ORDER BY id");
    const data = rows.map((promo) => ({
      ...promo,
      productosAplicables: promo.productosAplicables ? JSON.parse(promo.productosAplicables) : [],
    }));
    return sendJson(res, { data });
  } catch (error) {
    console.error("Error en GET /api/promociones:", error);
    return sendError(res, "Error al obtener promociones.", 500);
  }
});

app.post("/api/promociones", async (req, res) => {
  const { codigo, descripcion, descuento, tipo, fechaInicio, fechaFin, productosAplicables } = req.body;
  if (!codigo) return sendError(res, "Código de promoción requerido.");

  try {
    const result = await queryDb(
      `INSERT INTO promociones (codigo, descripcion, descuento, tipo, estado, fechaInicio, fechaFin, productosAplicables, usos)
       VALUES (?, ?, ?, ?, 'activo', ?, ?, ?, 0)`,
      [
        codigo,
        descripcion || null,
        descuento || 0,
        tipo || null,
        fechaInicio || null,
        fechaFin || null,
        JSON.stringify(productosAplicables || []),
      ]
    );

    const newPromocion = {
      id: result.insertId,
      codigo,
      descripcion: descripcion || null,
      descuento: descuento || 0,
      tipo: tipo || null,
      estado: "activo",
      fechaInicio: fechaInicio || null,
      fechaFin: fechaFin || null,
      productosAplicables: productosAplicables || [],
      usos: 0,
    };

    return sendJson(res, { message: "Promoción creada exitosamente", data: newPromocion });
  } catch (error) {
    console.error("Error en POST /api/promociones:", error);
    return sendError(res, "Error al crear promoción.", 500);
  }
});

app.put("/api/promociones/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { codigo, descripcion, descuento, tipo, estado, fechaInicio, fechaFin, productosAplicables } = req.body;

  try {
    const promos = await queryDb("SELECT * FROM promociones WHERE id = ? LIMIT 1", [id]);
    if (promos.length === 0) return sendError(res, "Promoción no encontrada", 404);

    const current = promos[0];
    const updated = {
      codigo: codigo ?? current.codigo,
      descripcion: descripcion ?? current.descripcion,
      descuento: descuento !== undefined ? descuento : current.descuento,
      tipo: tipo ?? current.tipo,
      estado: estado ?? current.estado,
      fechaInicio: fechaInicio ?? current.fechaInicio,
      fechaFin: fechaFin ?? current.fechaFin,
      productosAplicables: productosAplicables !== undefined ? productosAplicables : (current.productosAplicables ? JSON.parse(current.productosAplicables) : []),
    };

    await queryDb(
      `UPDATE promociones SET codigo = ?, descripcion = ?, descuento = ?, tipo = ?, estado = ?, fechaInicio = ?, fechaFin = ?, productosAplicables = ? WHERE id = ?`,
      [
        updated.codigo,
        updated.descripcion,
        updated.descuento,
        updated.tipo,
        updated.estado,
        updated.fechaInicio,
        updated.fechaFin,
        JSON.stringify(updated.productosAplicables),
        id,
      ]
    );

    return sendJson(res, { message: "Promoción actualizada exitosamente", data: { id, ...updated } });
  } catch (error) {
    console.error("Error en PUT /api/promociones/:id:", error);
    return sendError(res, "Error al actualizar promoción.", 500);
  }
});

app.delete("/api/promociones/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);

  try {
    const promos = await queryDb("SELECT * FROM promociones WHERE id = ? LIMIT 1", [id]);
    if (promos.length === 0) return sendError(res, "Promoción no encontrada", 404);

    await queryDb("DELETE FROM promociones WHERE id = ?", [id]);
    const deleted = promos[0];
    deleted.productosAplicables = deleted.productosAplicables ? JSON.parse(deleted.productosAplicables) : [];
    return sendJson(res, { message: "Promoción eliminada exitosamente", data: deleted });
  } catch (error) {
    console.error("Error en DELETE /api/promociones/:id:", error);
    return sendError(res, "Error al eliminar promoción.", 500);
  }
});

// ENDPOINTS CRUD - MOVIMIENTOS DE INVENTARIO
app.get("/api/movimientos", async (req, res) => {
  try {
    const rows = await queryDb("SELECT * FROM movimientos ORDER BY id");
    return sendJson(res, { data: rows });
  } catch (error) {
    console.error("Error en GET /api/movimientos:", error);
    return sendError(res, "Error al obtener movimientos.", 500);
  }
});

app.post("/api/movimientos", async (req, res) => {
  const { productoId, tipo, cantidad, origen, nota, usuario, referencia } = req.body;
  if (!productoId || !tipo || cantidad === undefined) {
    return sendError(res, "Producto, tipo y cantidad son requeridos.");
  }

  try {
    const result = await queryDb(
      `INSERT INTO movimientos (productoId, tipo, cantidad, origen, fecha, nota, usuario, referencia)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        productoId,
        tipo,
        cantidad,
        origen || null,
        new Date().toISOString().split("T")[0],
        nota || null,
        usuario || null,
        referencia || null,
      ]
    );

    const newMovimiento = {
      id: result.insertId,
      productoId,
      tipo,
      cantidad,
      origen: origen || null,
      fecha: new Date().toISOString().split("T")[0],
      nota: nota || null,
      usuario: usuario || null,
      referencia: referencia || null,
    };

    const productRows = await queryDb("SELECT stock FROM productos WHERE id = ? LIMIT 1", [productoId]);
    if (productRows.length > 0) {
      const producto = productRows[0];
      const newStock = producto.stock + cantidad;
      await queryDb("UPDATE productos SET stock = ? WHERE id = ?", [newStock, productoId]);
    }

    return sendJson(res, { message: "Movimiento registrado exitosamente", data: newMovimiento });
  } catch (error) {
    console.error("Error en POST /api/movimientos:", error);
    return sendError(res, "Error al registrar movimiento.", 500);
  }
});

app.put("/api/movimientos/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { tipo, cantidad, origen, nota, usuario, referencia } = req.body;

  try {
    const rows = await queryDb("SELECT * FROM movimientos WHERE id = ? LIMIT 1", [id]);
    if (rows.length === 0) return sendError(res, "Movimiento no encontrado", 404);

    const movimiento = rows[0];
    const updated = {
      tipo: tipo ?? movimiento.tipo,
      cantidad: cantidad !== undefined ? cantidad : movimiento.cantidad,
      origen: origen ?? movimiento.origen,
      nota: nota ?? movimiento.nota,
      usuario: usuario ?? movimiento.usuario,
      referencia: referencia ?? movimiento.referencia,
    };

    await queryDb(
      `UPDATE movimientos SET tipo = ?, cantidad = ?, origen = ?, nota = ?, usuario = ?, referencia = ? WHERE id = ?`,
      [
        updated.tipo,
        updated.cantidad,
        updated.origen,
        updated.nota,
        updated.usuario,
        updated.referencia,
        id,
      ]
    );

    return sendJson(res, { message: "Movimiento actualizado exitosamente", data: { id, ...updated } });
  } catch (error) {
    console.error("Error en PUT /api/movimientos/:id:", error);
    return sendError(res, "Error al actualizar movimiento.", 500);
  }
});

app.delete("/api/movimientos/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);

  try {
    const rows = await queryDb("SELECT * FROM movimientos WHERE id = ? LIMIT 1", [id]);
    if (rows.length === 0) return sendError(res, "Movimiento no encontrado", 404);

    await queryDb("DELETE FROM movimientos WHERE id = ?", [id]);
    return sendJson(res, { message: "Movimiento eliminado exitosamente", data: rows[0] });
  } catch (error) {
    console.error("Error en DELETE /api/movimientos/:id:", error);
    return sendError(res, "Error al eliminar movimiento.", 500);
  }
});

// Products - SQL-backed
app.get("/api/productos", async (req, res) => {
  try {
    const rows = await queryDb(
      "SELECT *, id AS id_productos FROM productos ORDER BY id"
    );
    return sendJson(res, { products: rows, data: rows });
  } catch (error) {
    console.error("Error en GET /api/productos:", error);
    return sendError(res, "Error al obtener productos.", 500);
  }
});

app.post("/api/productos", async (req, res) => {
  const { nombre, precio, stock, categoria, descripcion, estado, imagen, id_categoria, id_proveedor } = req.body;
  if (!nombre) return sendError(res, "Nombre de producto requerido.");

  try {
    const result = await queryDb(
      `INSERT INTO productos (nombre, precio, stock, categoria, descripcion, estado, imagen, id_categoria, id_proveedor)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nombre,
        precio || 0,
        stock || 0,
        categoria || id_categoria || "Sin categoría",
        descripcion || "",
        estado || "Disponible",
        imagen || "",
        id_categoria || null,
        id_proveedor || null,
      ]
    );

    const newProduct = {
      id_productos: result.insertId,
      nombre,
      precio: precio || 0,
      stock: stock || 0,
      categoria: categoria || id_categoria || "Sin categoría",
      descripcion: descripcion || "",
      estado: estado || "Disponible",
      imagen: imagen || "",
      id_categoria: id_categoria || null,
      id_proveedor: id_proveedor || null,
    };

    return sendJson(res, { message: "Producto creado exitosamente", product: newProduct });
  } catch (error) {
    console.error("Error en POST /api/productos:", error);
    return sendError(res, "Error al crear producto.", 500);
  }
});

app.get("/api/sales/products", async (req, res) => {
  try {
    const { search, category, precioMin, precioMax } = req.query;
    let sql = "SELECT *, id AS id_productos FROM productos WHERE 1=1";
    const params = [];

    if (search) {
      sql += " AND LOWER(nombre) LIKE ?";
      params.push(`%${search.toLowerCase()}%`);
    }

    if (category && category !== "todas") {
      sql += " AND LOWER(categoria) = ?";
      params.push(category.toLowerCase());
    }

    if (precioMin) {
      sql += " AND precio >= ?";
      params.push(parseFloat(precioMin));
    }

    if (precioMax) {
      sql += " AND precio <= ?";
      params.push(parseFloat(precioMax));
    }

    const productsFiltered = await queryDb(sql, params);
    return sendJson(res, { products: productsFiltered, data: productsFiltered });
  } catch (error) {
    console.error("Error en GET /api/sales/products:", error);
    return sendError(res, "Error al obtener productos de ventas.", 500);
  }
});

app.get("/api/sales/categories", async (req, res) => {
  try {
    const categories = await queryDb("SELECT DISTINCT categoria FROM productos WHERE categoria IS NOT NULL AND categoria != ''");
    return sendJson(res, { categories: categories.map((row) => row.categoria) });
  } catch (error) {
    console.error("Error en GET /api/sales/categories:", error);
    return sendError(res, "Error al obtener categorías.", 500);
  }
});

app.post("/api/sales/orders", async (req, res) => {
  const { items, total, cliente_id } = req.body;
  try {
    const cid = cliente_id || 1;
    const result = await queryDb(
      "INSERT INTO ordenes (cliente_id, total, estado, fecha) VALUES (?, ?, ?, ?)",
      [cid, total || 0, 'completado', new Date().toISOString().split("T")[0]]
    );
    const orderId = result.insertId;

    if (items && Array.isArray(items)) {
      for (const item of items) {
        await queryDb(
          "INSERT INTO orden_items (orden_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)",
          [orderId, item.id || item.id_productos, item.qty || item.cantidad || 1, item.precio || 0]
        );
        await queryDb("UPDATE productos SET stock = stock - ? WHERE id = ?", [item.qty || item.cantidad || 1, item.id || item.id_productos]);
      }
    }
    
    return sendJson(res, { message: "Orden creada exitosamente", orderId });
  } catch (error) {
    console.error("Error en POST /api/sales/orders:", error);
    return sendError(res, "Error al crear orden.", 500);
  }
});
<<<<<<< HEAD
=======
  } catch (error) {
    console.error("Error en POST /api/sales/orders:", error);
    return sendError(res, "Error al crear orden.", 500);
  }
});

>>>>>>> 5967deb883b21e288aeaf9f1a8fa0591b1892be1
// Endpoints adicionales para productos
app.get("/api/productos/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const rows = await queryDb(
      "SELECT *, id AS id_productos FROM productos WHERE id = ? LIMIT 1",
      [parseInt(id, 10)]
    );
    if (rows.length === 0) {
      return sendError(res, "Producto no encontrado", 404);
    }
    return sendJson(res, { product: rows[0] });
  } catch (error) {
    console.error("Error en GET /api/productos/:id:", error);
    return sendError(res, "Error al obtener producto.", 500);
  }
});

app.put("/api/productos/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre, precio, stock, categoria, descripcion, estado, imagen, id_categoria, id_proveedor } = req.body;

  try {
    const rows = await queryDb("SELECT * FROM productos WHERE id = ? LIMIT 1", [parseInt(id, 10)]);
    if (rows.length === 0) {
      return sendError(res, "Producto no encontrado", 404);
    }

    const product = rows[0];
    const updated = {
      nombre: nombre ?? product.nombre,
      precio: precio !== undefined ? precio : product.precio,
      stock: stock !== undefined ? stock : product.stock,
      categoria: categoria ?? (id_categoria ?? product.categoria),
      descripcion: descripcion ?? product.descripcion,
      estado: estado ?? product.estado,
      imagen: imagen ?? product.imagen,
      id_categoria: id_categoria ?? product.id_categoria,
      id_proveedor: id_proveedor ?? product.id_proveedor,
    };

    await queryDb(
      `UPDATE productos SET nombre = ?, precio = ?, stock = ?, categoria = ?, descripcion = ?, estado = ?, imagen = ?, id_categoria = ?, id_proveedor = ? WHERE id = ?`,
      [updated.nombre, updated.precio, updated.stock, updated.categoria, updated.descripcion, updated.estado, updated.imagen, updated.id_categoria, updated.id_proveedor, parseInt(id, 10)]
    );

    return sendJson(res, { message: "Producto actualizado", product: { id_productos: parseInt(id, 10), ...updated } });
  } catch (error) {
    console.error("Error en PUT /api/productos/:id:", error);
    return sendError(res, "Error al actualizar producto.", 500);
  }
});

app.delete("/api/productos/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const rows = await queryDb("SELECT * FROM productos WHERE id = ? LIMIT 1", [parseInt(id, 10)]);
    if (rows.length === 0) {
      return sendError(res, "Producto no encontrado", 404);
    }
    await queryDb("DELETE FROM productos WHERE id = ?", [parseInt(id, 10)]);
    const deleted = rows[0];
    deleted.id_productos = deleted.id;
    delete deleted.id;
    return sendJson(res, { message: "Producto eliminado", product: deleted });
  } catch (error) {
    console.error("Error en DELETE /api/productos/:id:", error);
    return sendError(res, "Error al eliminar producto.", 500);
  }
});

// NUEVOS ENDPOINTS DE REPORTES
app.get("/api/reports/dashboard", async (req, res) => {
  try {
    const ordenesRows = await queryDb("SELECT COUNT(*) AS totalOrdenes, SUM(total) as totalVentas FROM ordenes");
    const { totalOrdenes, totalVentas } = ordenesRows[0];
    const ticketPromedio = totalOrdenes > 0 ? Math.round(totalVentas / totalOrdenes) : 0;
    
    const prodRows = await queryDb("SELECT SUM(stock) AS totalProductos, COUNT(*) AS productosEnStock FROM productos WHERE stock > 0");
    const { totalProductos, productosEnStock } = prodRows[0];
    
    return sendJson(res, {
      totalVentas: totalVentas || 0,
      totalOrdenes: totalOrdenes || 0,
      ticketPromedio,
      totalProductos: totalProductos || 0,
      productosEnStock: productosEnStock || 0
    });
  } catch(e) { return sendError(res, "Error dashboard"); }
});

app.get("/api/reports/sales-by-category", async (req, res) => {
  try {
    const rows = await queryDb(`
      SELECT IFNULL(p.categoria, 'Otros') AS name, SUM(oi.cantidad) AS cantidad, SUM(oi.cantidad * oi.precio_unitario) AS ventas 
      FROM orden_items oi 
      JOIN productos p ON oi.producto_id = p.id 
      GROUP BY p.categoria
    `);
    return sendJson(res, { data: rows });
  } catch(e) { return sendError(res, "Error category"); }
});

app.get("/api/reports/top-products", async (req, res) => {
  try {
    const rows = await queryDb(`
      SELECT p.nombre, SUM(oi.cantidad) AS cantidad, SUM(oi.cantidad * oi.precio_unitario) AS total 
      FROM orden_items oi 
      JOIN productos p ON oi.producto_id = p.id 
      GROUP BY p.id 
      ORDER BY cantidad DESC 
      LIMIT 10
    `);
    return sendJson(res, { data: rows });
  } catch(e) { return sendError(res, "Error top products"); }
});

app.get("/api/reports/monthly-sales", async (req, res) => {
  try {
    const rows = await queryDb(`
      SELECT DATE_FORMAT(fecha, '%b %Y') as mes, SUM(total) as ventas 
      FROM ordenes 
      GROUP BY mes 
      ORDER BY MIN(fecha)
    `);
    return sendJson(res, { data: rows });
  } catch(e) { return sendError(res, "Error monthly sales"); }
});

app.get("/api/reports/clients-dashboard", async (req, res) => {
  try {
    const totals = await queryDb("SELECT COUNT(*) AS totalClientes FROM users WHERE id_rol = 3");
    const activos = await queryDb("SELECT COUNT(DISTINCT cliente_id) AS clientesActivos FROM ordenes");
    const rev = await queryDb("SELECT SUM(total) as totalIngresos FROM ordenes");
    const totalOrdenes = await queryDb("SELECT COUNT(*) as c FROM ordenes");
    
    const { totalClientes } = totals[0] || { totalClientes: 0 };
    const { clientesActivos } = activos[0] || { clientesActivos: 0 };
    const totalIngresos = rev[0] ? rev[0].totalIngresos : 0;
    const ordenesCount = totalOrdenes[0] ? totalOrdenes[0].c : 0;
    
    const compraPromedio = clientesActivos > 0 ? Math.round(totalIngresos / clientesActivos) : 0;
    const frecuenciaPromedio = clientesActivos > 0 ? (ordenesCount / clientesActivos).toFixed(1) : 0;
    
    const best = await queryDb("SELECT u.nombre, SUM(o.total) as totalCompras FROM ordenes o JOIN users u ON o.cliente_id = u.id GROUP BY u.id ORDER BY totalCompras DESC LIMIT 1");
    
    return sendJson(res, {
      totalClientes,
      clientesActivos,
      compraPromedio,
      frecuenciaPromedio,
      clienteMasValioso: best.length > 0 ? best[0].nombre : "N/A",
      ingresoClienteMasValioso: best.length > 0 ? best[0].totalCompras : 0
    });
  } catch(e) { return sendError(res, "Error client dashboard"); }
});

app.get("/api/reports/clients-ranking", async (req, res) => {
  try {
    const rows = await queryDb(`
      SELECT u.nombre, IFNULL(u.direccion, 'N/A') as ciudad, SUM(o.total) as totalGasto, COUNT(o.id) as compras 
      FROM ordenes o 
      JOIN users u ON o.cliente_id = u.id 
      GROUP BY u.id 
      ORDER BY totalGasto DESC 
      LIMIT 10
    `);
    const mapped = rows.map((r, i) => ({ ...r, ranking: i + 1 }));
    return sendJson(res, { data: mapped });
  } catch(e) { return sendError(res, "Error ranking"); }
});

app.get("/api/reports/clients-by-city", async (req, res) => {
  try {
    const rows = await queryDb(`
      SELECT IFNULL(u.direccion, 'Sin Ciudad') AS ciudad, COUNT(DISTINCT u.id) as clientes, SUM(o.total) as gasto 
      FROM ordenes o 
      JOIN users u ON o.cliente_id = u.id 
      GROUP BY ciudad
    `);
    return sendJson(res, { data: rows });
  } catch(e) { return sendError(res, "Error city"); }
});

app.get("/api/reports/monthly-new-clients", async (req, res) => {
  try {
    const rows = await queryDb(`
      SELECT DATE_FORMAT(created_at, '%b %Y') as mes, COUNT(*) as nuevoClientes, MIN(created_at) as fecha 
      FROM users WHERE id_rol = 3 
      GROUP BY mes 
      ORDER BY fecha
    `);
    let acc = 0;
    const data = rows.map(r => { acc += r.nuevoClientes; return { mes: r.mes, nuevoClientes: r.nuevoClientes, totalAcumulado: acc }; });
    return sendJson(res, { data });
  } catch(e) { return sendError(res, "Error monthly clients"); }
});

app.get("/api/reports/clients-lifetime", async (req, res) => {
  try {
    const rows = await queryDb(`
      SELECT 
        SUM(CASE WHEN totalGasto >= 5000000 THEN 1 ELSE 0 END) as VIP,
        SUM(CASE WHEN totalGasto >= 2000000 AND totalGasto < 5000000 THEN 1 ELSE 0 END) as Premium,
        SUM(CASE WHEN totalGasto > 0 AND totalGasto < 2000000 THEN 1 ELSE 0 END) as Regular
      FROM (SELECT SUM(total) as totalGasto FROM ordenes GROUP BY cliente_id) as totales
    `);
    
    const countZeros = await queryDb("SELECT COUNT(*) as c FROM users WHERE id_rol = 3 AND id NOT IN (SELECT cliente_id FROM ordenes)");
    
    const reportRow = rows[0] || {VIP:0, Premium:0, Regular:0};
    const data = [
      { name: "VIP", clientes: reportRow.VIP || 0 },
      { name: "Premium", clientes: reportRow.Premium || 0 },
      { name: "Regular", clientes: reportRow.Regular || 0 },
      { name: "Nuevos", clientes: countZeros.length > 0 ? countZeros[0].c : 0 }
    ];
    return sendJson(res, { data });
  } catch(e) { console.error(e); return sendError(res, "Error lifetime"); }
});

app.get("/api/reports/clients-growth", async (req, res) => {
  try {
    const rows = await queryDb(`
      SELECT DATE_FORMAT(created_at, '%b %Y') as mes, COUNT(*) as nuevoClientes, MIN(created_at) as fecha 
      FROM users WHERE id_rol = 3 
      GROUP BY mes 
      ORDER BY fecha
    `);
    let acc = 0;
    const data = rows.map(r => { acc += r.nuevoClientes; return { mes: r.mes, nuevoClientes: r.nuevoClientes, totalAcumulado: acc }; });
    return sendJson(res, { data });
  } catch(e) { return sendError(res, "Error growth"); }
});

// Endpoint de prueba de conexión a BD

app.get("/api/health", (req, res) => {
  return sendJson(res, { 
    message: "Servidor funcionando correctamente",
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Mock backend running on http://localhost:${PORT}`);
      console.log(`API Base URL: http://localhost:${PORT}/api`);
      console.log(`Check health: http://localhost:${PORT}/api/health`);
    });
  })
  .catch((error) => {
    console.error("Error inicializando la base de datos:", error);
    process.exit(1);
  });
