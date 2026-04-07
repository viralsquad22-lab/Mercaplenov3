import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// ============ DATOS EN MEMORIA ============

const products = [
  // Electrónica (10)
  { id: 1, nombre: "iPhone 14 Pro", precio: 1200000, stock: 8, categoria: "Electrónica", descripcion: "Smartphone Apple últimos modelo" },
  { id: 2, nombre: "Samsung Galaxy S23", precio: 950000, stock: 12, categoria: "Electrónica", descripcion: "Teléfono Android premium" },
  { id: 3, nombre: "MacBook Air M2", precio: 2500000, stock: 5, categoria: "Electrónica", descripcion: "Laptop Apple ultraligera" },
  { id: 4, nombre: "iPad Pro 12.9", precio: 1800000, stock: 6, categoria: "Electrónica", descripcion: "Tablet Apple profesional" },
  { id: 5, nombre: "AirPods Pro", precio: 350000, stock: 20, categoria: "Electrónica", descripcion: "Auriculares inalámbricos Apple" },
  { id: 6, nombre: "Gaming Mouse Logitech", precio: 150000, stock: 15, categoria: "Electrónica", descripcion: "Mouse gamer RGB" },
  { id: 7, nombre: "Teclado Mecánico RGB", precio: 280000, stock: 10, categoria: "Electrónica", descripcion: "Teclado gaming profesional" },
  { id: 8, nombre: "Monitor LG 27\" 4K", precio: 800000, stock: 7, categoria: "Electrónica", descripcion: "Monitor IPS ultrarápido" },
  { id: 9, nombre: "Cámara Canon EOS R5", precio: 5000000, stock: 3, categoria: "Electrónica", descripcion: "Cámara profesional mirrorless" },
  { id: 10, nombre: "Audífonos Bose QC45", precio: 420000, stock: 14, categoria: "Electrónica", descripcion: "Audífonos con cancelación de ruido" },
  
  // Ropa (10)
  { id: 11, nombre: "Camiseta Nike", precio: 120000, stock: 25, categoria: "Ropa", descripcion: "Camiseta deportiva de algodón" },
  { id: 12, nombre: "Pantalón Adidas Originals", precio: 180000, stock: 18, categoria: "Ropa", descripcion: "Pantalón deportivo clásico" },
  { id: 13, nombre: "Sudadera Puma", precio: 200000, stock: 12, categoria: "Ropa", descripcion: "Sudadera cómoda y cálida" },
  { id: 14, nombre: "Jeans Levi's", precio: 220000, stock: 20, categoria: "Ropa", descripcion: "Jeans clásicos 501" },
  { id: 15, nombre: "Chaqueta The North Face", precio: 450000, stock: 8, categoria: "Ropa", descripcion: "Chaqueta impermeable para montaña" },
  { id: 16, nombre: "Zapatos Converse", precio: 150000, stock: 22, categoria: "Ropa", descripcion: "Zapatillas casuales icónicas" },
  { id: 17, nombre: "Zapatos Nike Air Max", precio: 350000, stock: 16, categoria: "Ropa", descripcion: "Zapatillas deportivas cómodas" },
  { id: 18, nombre: "Gorro Beanie Columbia", precio: 85000, stock: 30, categoria: "Ropa", descripcion: "Gorro de invierno de lana" },
  { id: 19, nombre: "Calcetines Pack 6", precio: 45000, stock: 50, categoria: "Ropa", descripcion: "Set de calcetines deportivos" },
  { id: 20, nombre: "Bufanda Hermés", precio: 280000, stock: 6, categoria: "Ropa", descripcion: "Bufanda de seda premium" },
  
  // Hogar (10)
  { id: 21, nombre: "Sofá Gris 3 Cuerpos", precio: 1200000, stock: 4, categoria: "Hogar", descripcion: "Sofá cómodo para sala" },
  { id: 22, nombre: "Lámpara LED Modern", precio: 180000, stock: 14, categoria: "Hogar", descripcion: "Lámpara decorativa LED" },
  { id: 23, nombre: "Almohada Memory Foam", precio: 120000, stock: 20, categoria: "Hogar", descripcion: "Almohada ergonómica premium" },
  { id: 24, nombre: "Sábanas 100% Algodón", precio: 150000, stock: 25, categoria: "Hogar", descripcion: "Set de sábanas suave y duradero" },
  { id: 25, nombre: "Mesa de Comedor Madera", precio: 800000, stock: 5, categoria: "Hogar", descripcion: "Mesa extensible para 6 personas" },
  { id: 26, nombre: "Estantería Flotante", precio: 200000, stock: 12, categoria: "Hogar", descripcion: "Estantería moderna para pared" },
  { id: 27, nombre: "Tapete Persa", precio: 350000, stock: 8, categoria: "Hogar", descripcion: "Tapete decorativo auténtico" },
  { id: 28, nombre: "Cortinas Blackout", precio: 180000, stock: 18, categoria: "Hogar", descripcion: "Cortinas aislantes 2 metros" },
  { id: 29, nombre: "Espejo de Pared", precio: 220000, stock: 10, categoria: "Hogar", descripcion: "Espejo decorativo dorado" },
  { id: 30, nombre: "Maceta Cerámica Set", precio: 95000, stock: 35, categoria: "Hogar", descripcion: "Set 3 macetas decorativas" },
  
  // Accesorios (10)
  { id: 31, nombre: "Smartwatch Apple Watch", precio: 850000, stock: 11, categoria: "Accesorios", descripcion: "Reloj inteligente Apple" },
  { id: 32, nombre: "Power Bank 20000mAh", precio: 120000, stock: 28, categoria: "Accesorios", descripcion: "Batería externa rápida" },
  { id: 33, nombre: "Cable USB-C 2m", precio: 35000, stock: 40, categoria: "Accesorios", descripcion: "Cable de carga rápida" },
  { id: 34, nombre: "Cargador Inalámbrico", precio: 85000, stock: 19, categoria: "Accesorios", descripcion: "Cargador por inducción" },
  { id: 35, nombre: "Funda Galaxy S23", precio: 45000, stock: 32, categoria: "Accesorios", descripcion: "Funda protectora resistente" },
  { id: 36, nombre: "Protector de Pantalla", precio: 25000, stock: 60, categoria: "Accesorios", descripcion: "Vidrio templado 9H" },
  { id: 37, nombre: "Anillo de Luz LED", precio: 280000, stock: 9, categoria: "Accesorios", descripcion: "Ring light para fotos" },
  { id: 38, nombre: "Trípode Profesional", precio: 160000, stock: 13, categoria: "Accesorios", descripcion: "Trípode ajustable extensible" },
  { id: 39, nombre: "Bolsa para Laptop", precio: 180000, stock: 16, categoria: "Accesorios", descripcion: "Mochila resistente impermeable" },
  { id: 40, nombre: "Hub USB Thunderbolt", precio: 320000, stock: 7, categoria: "Accesorios", descripcion: "Expansor de puertos 7 en 1" }
];

// ============ FUNCIONES HELPER ============

function sendJson(res, data) {
  return res.json({ success: true, ...data });
}

function sendError(res, message, status = 400) {
  return res.status(status).json({ success: false, message });
}

// ============ ENDPOINTS PRODUCTO ============

app.get("/api/sales/products", (req, res) => {
  const { search, category, precioMin, precioMax } = req.query;
  
  let filtered = [...products];
  
  if (search) {
    filtered = filtered.filter(p => p.nombre.toLowerCase().includes(search.toLowerCase()));
  }
  
  if (category && category !== "todas") {
    filtered = filtered.filter(p => p.categoria && p.categoria.toLowerCase() === category.toLowerCase());
  }
  
  if (precioMin) {
    filtered = filtered.filter(p => p.precio >= parseFloat(precioMin));
  }
  
  if (precioMax) {
    filtered = filtered.filter(p => p.precio <= parseFloat(precioMax));
  }
  
  return sendJson(res, { products: filtered, data: filtered });
});

app.get("/api/sales/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.categoria).filter(Boolean))];
  return sendJson(res, { categories });
});

app.get("/api/sales/products/:id", (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return sendError(res, "Producto no encontrado", 404);
  return sendJson(res, { product });
});

app.post("/api/sales/orders", (req, res) => {
  return sendJson(res, { 
    message: "Orden creada exitosamente", 
    orderId: Math.random().toString(36).substr(2, 9) 
  });
});

// ============ HEALTH CHECK ============

app.get("/api/health", (req, res) => {
  return sendJson(res, { 
    message: "Servidor funcionando correctamente",
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

// ============ INICIAR SERVIDOR ============

app.listen(PORT, () => {
  console.log(`Mock backend running on http://localhost:${PORT}`);
  console.log(`API Base URL: http://localhost:${PORT}/api`);
  console.log(`Productos disponibles: ${products.length}`);
  console.log(`Endpoint productos: http://localhost:${PORT}/api/sales/products`);
});
