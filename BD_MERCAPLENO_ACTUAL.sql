-- ============================================================================
-- MERCAPLENO - BASE DE DATOS ACTUAL
-- Base de Datos Optimizada para la API
-- Versión: 1.0 (6 de Abril 2026)
-- ============================================================================
-- Esta es la base de datos REQUERIDA para que la API funcione correctamente
-- Compatible con: server.js, MySQL 5.7+, MariaDB 10.4+
-- ============================================================================

-- Crear base de datos
DROP DATABASE IF EXISTS `mercapleno`;
CREATE DATABASE `mercapleno` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `mercapleno`;

-- ============================================================================
-- 1. TABLA: USUARIOS (Authentication)
-- ============================================================================
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL,
  `apellido` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `direccion` VARCHAR(255),
  `fecha_nacimiento` DATE,
  `id_tipo_identificacion` INT,
  `numero_identificacion` VARCHAR(100),
  `id_rol` INT NOT NULL DEFAULT 3,
  `token` VARCHAR(255),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_email` (`email`),
  INDEX `idx_id_rol` (`id_rol`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Usuarios de prueba
INSERT INTO `users` (`nombre`, `apellido`, `email`, `password`, `id_rol`, `token`) VALUES
('Admin', 'Demo', 'admin@demo.com', 'admin', 1, 'admin-token-123'),
('Empleado', 'Demo', 'empleado@demo.com', 'empleado', 2, 'empleado-token-123');

-- ============================================================================
-- 2. TABLA: PRODUCTOS (Catálogo)
-- ============================================================================
CREATE TABLE IF NOT EXISTS `productos` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(255) NOT NULL,
  `precio` DECIMAL(15,2) NOT NULL DEFAULT 0,
  `stock` INT NOT NULL DEFAULT 0,
  `categoria` VARCHAR(100),
  `descripcion` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_categoria` (`categoria`),
  INDEX `idx_nombre` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Productos de ejemplo (40 productos en 4 categorías)
INSERT INTO `productos` (`nombre`, `precio`, `stock`, `categoria`, `descripcion`) VALUES
-- Electrónica
('iPhone 14 Pro', 1200000, 8, 'Electrónica', 'Smartphone Apple últimos modelo'),
('Samsung Galaxy S23', 950000, 12, 'Electrónica', 'Teléfono Android premium'),
('MacBook Air M2', 2500000, 5, 'Electrónica', 'Laptop Apple ultraligera'),
('iPad Pro 12.9', 1800000, 6, 'Electrónica', 'Tablet Apple profesional'),
('AirPods Pro', 350000, 20, 'Electrónica', 'Auriculares inalámbricos Apple'),
('Gaming Mouse Logitech', 150000, 15, 'Electrónica', 'Mouse gamer RGB'),
('Teclado Mecánico RGB', 280000, 10, 'Electrónica', 'Teclado gaming profesional'),
('Monitor LG 27" 4K', 800000, 7, 'Electrónica', 'Monitor IPS ultrarápido'),
('Cámara Canon EOS R5', 5000000, 3, 'Electrónica', 'Cámara profesional mirrorless'),
('Audífonos Bose QC45', 420000, 14, 'Electrónica', 'Audífonos con cancelación de ruido'),
-- Ropa
('Camiseta Nike', 120000, 25, 'Ropa', 'Camiseta deportiva de algodón'),
('Pantalón Adidas Originals', 180000, 18, 'Ropa', 'Pantalón deportivo clásico'),
('Sudadera Puma', 200000, 12, 'Ropa', 'Sudadera cómoda y cálida'),
('Jeans Levi''s', 220000, 20, 'Ropa', 'Jeans clásicos 501'),
('Chaqueta The North Face', 450000, 8, 'Ropa', 'Chaqueta impermeable para montaña'),
('Zapatos Converse', 150000, 22, 'Ropa', 'Zapatillas casuales icónicas'),
('Zapatos Nike Air Max', 350000, 16, 'Ropa', 'Zapatillas deportivas cómodas'),
('Gorro Beanie Columbia', 85000, 30, 'Ropa', 'Gorro de invierno de lana'),
('Calcetines Pack 6', 45000, 50, 'Ropa', 'Set de calcetines deportivos'),
('Bufanda Hermés', 280000, 6, 'Ropa', 'Bufanda de seda premium'),
-- Hogar
('Sofá Gris 3 Cuerpos', 1200000, 4, 'Hogar', 'Sofá cómodo para sala'),
('Lámpara LED Modern', 180000, 14, 'Hogar', 'Lámpara decorativa LED'),
('Almohada Memory Foam', 120000, 20, 'Hogar', 'Almohada ergonómica premium'),
('Sábanas 100% Algodón', 150000, 25, 'Hogar', 'Set de sábanas suave y duradero'),
('Mesa de Comedor Madera', 800000, 5, 'Hogar', 'Mesa extensible para 6 personas'),
('Estantería Flotante', 200000, 12, 'Hogar', 'Estantería moderna para pared'),
('Tapete Persa', 350000, 8, 'Hogar', 'Tapete decorativo auténtico'),
('Cortinas Blackout', 180000, 18, 'Hogar', 'Cortinas aislantes 2 metros'),
('Espejo de Pared', 220000, 10, 'Hogar', 'Espejo decorativo dorado'),
('Maceta Cerámica Set', 95000, 35, 'Hogar', 'Set 3 macetas decorativas'),
-- Accesorios
('Smartwatch Apple Watch', 850000, 11, 'Accesorios', 'Reloj inteligente Apple'),
('Power Bank 20000mAh', 120000, 28, 'Accesorios', 'Batería externa rápida'),
('Cable USB-C 2m', 35000, 40, 'Accesorios', 'Cable de carga rápida'),
('Cargador Inalámbrico', 85000, 19, 'Accesorios', 'Cargador por inducción'),
('Funda Galaxy S23', 45000, 32, 'Accesorios', 'Funda protectora resistente'),
('Protector de Pantalla', 25000, 60, 'Accesorios', 'Vidrio templado 9H'),
('Anillo de Luz LED', 280000, 9, 'Accesorios', 'Ring light para fotos'),
('Trípode Profesional', 160000, 13, 'Accesorios', 'Trípode ajustable extensible'),
('Bolsa para Laptop', 180000, 16, 'Accesorios', 'Mochila resistente impermeable'),
('Hub USB Thunderbolt', 320000, 7, 'Accesorios', 'Expansor de puertos 7 en 1');

-- ============================================================================
-- 3. TABLA: PROVEEDORES
-- ============================================================================
CREATE TABLE IF NOT EXISTS `proveedores` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255),
  `telefono` VARCHAR(50),
  `ciudad` VARCHAR(100),
  `productos` INT NOT NULL DEFAULT 0,
  `estado` VARCHAR(50) DEFAULT 'activo',
  `contacto` VARCHAR(255),
  `tipo` VARCHAR(100),
  `fechaRegistro` DATE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_estado` (`estado`),
  INDEX `idx_nombre` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- 10 proveedores de ejemplo
INSERT INTO `proveedores` (`nombre`, `email`, `telefono`, `ciudad`, `productos`, `estado`, `contacto`, `tipo`, `fechaRegistro`) VALUES
('Distribuidora Plus', 'contacto@distribplus.com', '3101234567', 'Bogotá', 12, 'activo', 'Juan Martínez', 'Mayorista', '2024-01-15'),
('Importaciones Global', 'info@impglobal.com', '3102345678', 'Medellín', 8, 'activo', 'María López', 'Importador', '2024-02-20'),
('Fabricas Unidas', 'ventas@fabunidas.com', '3103456789', 'Cali', 15, 'activo', 'Carlos García', 'Fabricante', '2024-03-10'),
('Logística del Caribe', 'logistica@delcaribe.com', '3104567890', 'Barranquilla', 6, 'activo', 'Antonio Smith', 'Distribuidor', '2024-04-05'),
('Tech Supplies Colombia', 'sales@techsupply.co', '3105678901', 'Bogotá', 18, 'activo', 'Sandra Rodríguez', 'Mayorista', '2024-05-12'),
('Muebles Finos SA', 'muebles@finos.com', '3106789012', 'Medellín', 10, 'suspendido', 'Roberto Díaz', 'Fabricante', '2024-06-18'),
('Ropa Mayorista Premium', 'ropa@mayorista.com', '3107890123', 'Bogotá', 25, 'activo', 'Francisca Moreno', 'Mayorista', '2024-07-22'),
('Accesorios Internacionales', 'accesorios@intl.com', '3108901234', 'Cali', 14, 'activo', 'Héctor Vargas', 'Importador', '2024-08-30'),
('Hogar y Decoración', 'hogar@decoration.co', '3109012345', 'Cartagena', 11, 'activo', 'Verónica Silva', 'Distribuidor', '2024-09-14'),
('Electrónica Direct', 'electronica@direct.com', '3100123456', 'Bogotá', 20, 'activo', 'Pablo Gómez', 'Mayorista', '2024-10-25');

-- ============================================================================
-- 4. TABLA: PROMOCIONES
-- ============================================================================
CREATE TABLE IF NOT EXISTS `promociones` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `codigo` VARCHAR(100) NOT NULL UNIQUE,
  `descripcion` TEXT,
  `descuento` DECIMAL(15,2) DEFAULT 0,
  `tipo` VARCHAR(50),
  `estado` VARCHAR(50) DEFAULT 'activo',
  `fechaInicio` DATE,
  `fechaFin` DATE,
  `productosAplicables` TEXT,
  `usos` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_estado` (`estado`),
  INDEX `idx_codigo` (`codigo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- 8 promociones de ejemplo
INSERT INTO `promociones` (`codigo`, `descripcion`, `descuento`, `tipo`, `estado`, `fechaInicio`, `fechaFin`, `productosAplicables`, `usos`) VALUES
('SPRING25', 'Descuento Primavera 25%', 25, 'porcentaje', 'activo', '2025-04-01', '2025-04-30', '[1,2,5,15,35]', 45),
('FREE-SHIP', 'Envío gratis en compras mayores a $500k', 0, 'envio', 'activo', '2025-02-15', '2025-12-31', 'todos', 128),
('VIP-BONUS', 'Clientes VIP: 15% OFF', 15, 'porcentaje', 'activo', '2025-01-01', '2025-12-31', 'todos', 67),
('TECH-PARTY', 'Tech Party: 20% en electrónica', 20, 'porcentaje', 'activo', '2025-03-01', '2025-04-30', '[31,32,33,34,37,38,40]', 23),
('HOME-50K', 'Bonificación $50k en compra de muebles', 50000, 'fijo', 'activo', '2025-02-01', '2025-05-31', '[21,25,27,29]', 12),
('CLEARANCE', 'Liquidación: 40% OFF en seleccionados', 40, 'porcentaje', 'inactivo', '2025-03-15', '2025-03-31', '[3,8,14,20]', 34),
('BDAY-PARTY', 'Mes de aniversario: 10% en todo', 10, 'porcentaje', 'activo', '2025-04-01', '2025-04-30', 'todos', 89),
('ROPA-XX', 'Ropa: Lleva 2 paga 1.5', 25, 'porcentaje', 'activo', '2025-02-01', '2025-12-31', '[15,16,17,18,19,20]', 56);

-- ============================================================================
-- 5. TABLA: MOVIMIENTOS (Inventario)
-- ============================================================================
CREATE TABLE IF NOT EXISTS `movimientos` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `productoId` INT,
  `tipo` VARCHAR(50),
  `cantidad` INT,
  `origen` VARCHAR(255),
  `fecha` DATE,
  `nota` TEXT,
  `usuario` VARCHAR(255),
  `referencia` VARCHAR(255),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_productoId` (`productoId`),
  INDEX `idx_fecha` (`fecha`),
  INDEX `idx_tipo` (`tipo`),
  FOREIGN KEY (`productoId`) REFERENCES `productos`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- 4 movimientos de ejemplo
INSERT INTO `movimientos` (`productoId`, `tipo`, `cantidad`, `origen`, `fecha`, `nota`, `usuario`, `referencia`) VALUES
(1, 'entrada', 100, 'Distribuidor Plus', '2025-04-01', 'Compra de iPhone 14 Pro', 'admin@demo.com', 'IMP-001'),
(5, 'salida', 15, 'Venta', '2025-04-02', 'Venta mostrador', 'empleado@demo.com', 'ORD-001'),
(2, 'entrada', 50, 'Importaciones Global', '2025-04-03', 'Compra de Samsung', 'admin@demo.com', 'IMP-002'),
(7, 'ajuste', -2, 'Retiro', '2025-04-04', 'Retiro de productos dañados', 'empleado@demo.com', 'ADJ-001');

-- ============================================================================
-- INFORMACIÓN DE CONFIGURACIÓN
-- ============================================================================
-- 
-- Nombre de Base de Datos: mercapleno
-- Usuario: root (por defecto en XAMPP)
-- Contraseña: (vacía por defecto)
-- Host: localhost
-- Puerto: 3306
--
-- Variables de entorno (.env) recomendadas:
-- DB_HOST=localhost
-- DB_PORT=3306
-- DB_USER=root
-- DB_PASSWORD=
-- DB_NAME=mercapleno
-- PORT=4000
--
-- Endpoints de API (después de importar):
-- GET  http://localhost:4000/api/health
-- GET  http://localhost:4000/api/productos
-- GET  http://localhost:4000/api/proveedores
-- GET  http://localhost:4000/api/promociones
-- POST http://localhost:4000/api/auth/login
--
-- ============================================================================
