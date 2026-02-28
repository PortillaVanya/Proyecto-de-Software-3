-- Base de datos para tienda_online con registro de clientes
-- Ejecuta esto en MySQL (por ejemplo, con MySQL Workbench o CLI)

DROP DATABASE IF EXISTS tienda_online;
CREATE DATABASE IF NOT EXISTS tienda_online CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tienda_online;

-- Tabla de roles
CREATE TABLE IF NOT EXISTS roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE,
  descripcion VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla de usuarios (para registro de clientes)
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  telefono VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  direccion VARCHAR(255),
  ciudad VARCHAR(100),
  codigo_postal VARCHAR(10),
  pais VARCHAR(100) DEFAULT 'España',
  fecha_nacimiento DATE,
  rol_id INT NOT NULL DEFAULT 2, -- Por defecto asigna rol 'cliente' (id 2)
  activo BOOLEAN DEFAULT TRUE,
  verified BOOLEAN DEFAULT FALSE, -- Para email verificado
  token_recuperacion VARCHAR(255),
  token_expiracion DATETIME,
  ultimo_acceso DATETIME,
  fecha_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_usuarios_roles FOREIGN KEY (rol_id) REFERENCES roles(id),
  INDEX idx_email (email),
  INDEX idx_rol (rol_id)
) ENGINE=InnoDB;

-- Tabla de categorías
CREATE TABLE IF NOT EXISTS categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL UNIQUE,
  descripcion TEXT,
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla de productos
CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  categoria_id INT NOT NULL,
  imagen_url VARCHAR(255),
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_productos_categorias FOREIGN KEY (categoria_id) REFERENCES categorias(id),
  CONSTRAINT chk_precio_positivo CHECK (precio > 0),
  CONSTRAINT chk_stock_no_negativo CHECK (stock >= 0),
  INDEX idx_categoria (categoria_id),
  INDEX idx_precio (precio)
) ENGINE=InnoDB;

-- Tabla de pedidos
CREATE TABLE IF NOT EXISTS pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  total DECIMAL(10,2) NOT NULL DEFAULT 0,
  direccion_envio VARCHAR(255) NOT NULL,
  ciudad_envio VARCHAR(100),
  codigo_postal_envio VARCHAR(10),
  estado ENUM('pendiente','confirmado','pagado','enviado','entregado','cancelado') NOT NULL DEFAULT 'pendiente',
  notas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_pedidos_usuarios FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  CONSTRAINT chk_total_positivo CHECK (total >= 0),
  INDEX idx_usuario (usuario_id),
  INDEX idx_fecha (fecha),
  INDEX idx_estado (estado)
) ENGINE=InnoDB;

-- Tabla de detalle_pedido
CREATE TABLE IF NOT EXISTS detalle_pedido (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id INT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) GENERATED ALWAYS AS (cantidad * precio) STORED,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_detalle_pedido_pedidos FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
  CONSTRAINT fk_detalle_pedido_productos FOREIGN KEY (producto_id) REFERENCES productos(id),
  CONSTRAINT chk_cantidad_positiva CHECK (cantidad > 0),
  CONSTRAINT chk_precio_positivo_detalle CHECK (precio > 0),
  INDEX idx_pedido (pedido_id),
  INDEX idx_producto (producto_id)
) ENGINE=InnoDB;

-- Tabla de pagos
CREATE TABLE IF NOT EXISTS pagos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id INT NOT NULL UNIQUE,
  metodo_pago ENUM('tarjeta_credito','tarjeta_debito','transferencia','paypal','efectivo','bizum') NOT NULL,
  estado ENUM('pendiente','completado','fallido','reembolsado') NOT NULL DEFAULT 'pendiente',
  monto DECIMAL(10,2) NOT NULL,
  fecha_pago DATETIME,
  transaccion_id VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_pagos_pedidos FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
  CONSTRAINT chk_monto_positivo CHECK (monto > 0),
  INDEX idx_pedido_pago (pedido_id),
  INDEX idx_estado_pago (estado)
) ENGINE=InnoDB;

-- Tabla de transportistas
CREATE TABLE IF NOT EXISTS transportistas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL UNIQUE,
  telefono VARCHAR(20),
  email VARCHAR(255),
  web VARCHAR(255),
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla de envios
CREATE TABLE IF NOT EXISTS envios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id INT NOT NULL UNIQUE,
  direccion_envio VARCHAR(255) NOT NULL,
  estado ENUM('pendiente','preparando','en camino','entregado','fallido') NOT NULL DEFAULT 'pendiente',
  transportista_id INT,
  fecha_envio DATETIME,
  fecha_entrega DATETIME,
  numero_seguimiento VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_envios_pedidos FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
  CONSTRAINT fk_envios_transportistas FOREIGN KEY (transportista_id) REFERENCES transportistas(id),
  INDEX idx_pedido_envio (pedido_id),
  INDEX idx_estado_envio (estado),
  INDEX idx_transportista (transportista_id)
) ENGINE=InnoDB;

-- Tabla de carrito_compras
CREATE TABLE IF NOT EXISTS carrito_compras (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  fecha_creacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_carrito_usuario_producto (usuario_id, producto_id),
  CONSTRAINT fk_carrito_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  CONSTRAINT fk_carrito_producto FOREIGN KEY (producto_id) REFERENCES productos(id),
  CONSTRAINT chk_cantidad_carrito_positiva CHECK (cantidad > 0),
  INDEX idx_usuario_carrito (usuario_id),
  INDEX idx_producto_carrito (producto_id)
) ENGINE=InnoDB;

-- Tabla de favoritos (para que los clientes guarden productos)
CREATE TABLE IF NOT EXISTS favoritos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  producto_id INT NOT NULL,
  fecha_creacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_favoritos_usuario_producto (usuario_id, producto_id),
  CONSTRAINT fk_favoritos_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  CONSTRAINT fk_favoritos_producto FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
  INDEX idx_usuario_favoritos (usuario_id)
) ENGINE=InnoDB;

-- Tabla de reseñas de productos
CREATE TABLE IF NOT EXISTS reseñas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  producto_id INT NOT NULL,
  puntuacion INT NOT NULL CHECK (puntuacion BETWEEN 1 AND 5),
  comentario TEXT,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_reseñas_usuario_producto (usuario_id, producto_id),
  CONSTRAINT fk_reseñas_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  CONSTRAINT fk_reseñas_producto FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
  INDEX idx_producto_reseñas (producto_id),
  INDEX idx_puntuacion (puntuacion)
) ENGINE=InnoDB;

-- ============================================
-- INSERCIÓN DE DATOS INICIALES
-- ============================================

-- Insertar roles
INSERT INTO roles (nombre, descripcion) VALUES 
('admin', 'Administrador con acceso total al sistema'),
('cliente', 'Cliente registrado en la tienda')
ON DUPLICATE KEY UPDATE 
descripcion = VALUES(descripcion);

-- Insertar categorías
INSERT INTO categorias (nombre, descripcion) VALUES
('Laptops', 'Computadores portátiles y ultrabooks'),
('Accesorios', 'Periféricos y accesorios para computadoras'),
('Componentes', 'Partes y hardware para ensamblar o actualizar'),
('Monitores', 'Pantallas y monitores'),
('Almacenamiento', 'Discos duros, SSD y unidades externas'),
('Software', 'Programas y licencias de software'),
('Tablets', 'Tablets y e-readers'),
('Smartphones', 'Teléfonos móviles y accesorios')
ON DUPLICATE KEY UPDATE 
descripcion = VALUES(descripcion);

-- Insertar transportistas
INSERT INTO transportistas (nombre, telefono, email, web) VALUES
('DHL', '900123456', 'atencion@dhl.es', 'www.dhl.es'),
('Correos', '900111222', 'atencion@correos.com', 'www.correos.es'),
('SEUR', '900333444', 'atencion@seur.com', 'www.seur.com'),
('MRW', '902300300', 'atencion@mrw.es', 'www.mrw.es')
ON DUPLICATE KEY UPDATE 
telefono = VALUES(telefono),
email = VALUES(email);

-- ============================================
-- REGISTRO DE CLIENTES (EJEMPLOS)
-- ============================================

-- Insertar usuario admin por defecto (contraseña: admin123 - hash de ejemplo)
-- IMPORTANTE: En producción usar password_hash() de PHP o similar
INSERT INTO usuarios (nombre, apellidos, email, telefono, password, direccion, ciudad, codigo_postal, rol_id, verified, fecha_registro) 
SELECT 'Admin', 'Sistema', 'admin@tienda.com', '600000000', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Calle Admin 123', 'Madrid', '28001', id, TRUE, NOW()
FROM roles WHERE nombre = 'admin'
ON DUPLICATE KEY UPDATE email = VALUES(email);

-- Insertar usuarios clientes de ejemplo (contraseña para todos: cliente123)
INSERT INTO usuarios (nombre, apellidos, email, telefono, password, direccion, ciudad, codigo_postal, pais, fecha_nacimiento, rol_id, verified, fecha_registro) 
SELECT 
  'Juan', 'García Pérez', 'juan.garcia@email.com', '600111222', 
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'Calle Mayor 45, 3ºB', 'Madrid', '28013', 'España', '1985-03-15',
  id, TRUE, '2024-01-15 10:30:00'
FROM roles WHERE nombre = 'cliente'
ON DUPLICATE KEY UPDATE email = VALUES(email);

INSERT INTO usuarios (nombre, apellidos, email, telefono, password, direccion, ciudad, codigo_postal, pais, fecha_nacimiento, rol_id, verified, fecha_registro) 
SELECT 
  'María', 'López Rodríguez', 'maria.lopez@email.com', '600222333', 
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'Avda. Diagonal 234, ático', 'Barcelona', '08018', 'España', '1990-07-22',
  id, TRUE, '2024-02-20 15:45:00'
FROM roles WHERE nombre = 'cliente'
ON DUPLICATE KEY UPDATE email = VALUES(email);

INSERT INTO usuarios (nombre, apellidos, email, telefono, password, direccion, ciudad, codigo_postal, pais, fecha_nacimiento, rol_id, verified, fecha_registro) 
SELECT 
  'Carlos', 'Martínez Sánchez', 'carlos.martinez@email.com', '600333444', 
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'Calle San Vicente 78, pta 12', 'Valencia', '46002', 'España', '1988-11-30',
  id, TRUE, '2024-03-05 09:15:00'
FROM roles WHERE nombre = 'cliente'
ON DUPLICATE KEY UPDATE email = VALUES(email);

INSERT INTO usuarios (nombre, apellidos, email, telefono, password, direccion, ciudad, codigo_postal, pais, fecha_nacimiento, rol_id, verified, fecha_registro) 
SELECT 
  'Ana', 'Fernández Gómez', 'ana.fernandez@email.com', '600444555', 
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'Calle Larios 12', 'Málaga', '29015', 'España', '1992-09-18',
  id, FALSE, '2024-03-10 12:00:00' -- Cliente no verificado aún
FROM roles WHERE nombre = 'cliente'
ON DUPLICATE KEY UPDATE email = VALUES(email);

-- Insertar más clientes de prueba
INSERT INTO usuarios (nombre, apellidos, email, telefono, password, direccion, ciudad, codigo_postal, pais, fecha_nacimiento, rol_id, verified, fecha_registro) 
SELECT 
  'Laura', 'Díaz Ruiz', 'laura.diaz@email.com', '600555666', 
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'Gran Vía 56', 'Bilbao', '48001', 'España', '1995-12-05',
  id, TRUE, '2024-01-28 14:20:00'
FROM roles WHERE nombre = 'cliente'
ON DUPLICATE KEY UPDATE email = VALUES(email);

-- ============================================
-- INSERTAR PRODUCTOS DE EJEMPLO
-- ============================================

INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id, imagen_url) VALUES
('Laptop HP Pavilion', 'Laptop HP Pavilion 15.6" Intel Core i5 8GB RAM 256GB SSD Windows 11', 599.99, 10, 
 (SELECT id FROM categorias WHERE nombre = 'Laptops'), 'hp_pavilion.jpg'),
('Laptop Dell Inspiron', 'Laptop Dell Inspiron 15.6" Intel Core i7 16GB RAM 512GB SSD', 899.99, 5, 
 (SELECT id FROM categorias WHERE nombre = 'Laptops'), 'dell_inspiron.jpg'),
('Mouse Inalámbrico Logitech', 'Mouse inalámbrico Logitech M185 color negro', 19.99, 50, 
 (SELECT id FROM categorias WHERE nombre = 'Accesorios'), 'logitech_m185.jpg'),
('Teclado Mecánico RGB', 'Teclado mecánico gaming con switches blue y retroiluminación RGB', 79.99, 30, 
 (SELECT id FROM categorias WHERE nombre = 'Accesorios'), 'teclado_rgb.jpg'),
('SSD Samsung 1TB', 'SSD Samsung EVO 1TB SATA III lectura 560MB/s', 129.99, 25, 
 (SELECT id FROM categorias WHERE nombre = 'Almacenamiento'), 'samsung_evo.jpg'),
('Monitor LG 24"', 'Monitor LG 24" IPS Full HD 75Hz', 159.99, 15, 
 (SELECT id FROM categorias WHERE nombre = 'Monitores'), 'lg_24.jpg'),
('iPhone 13', 'iPhone 13 128GB color medianoche', 799.99, 8, 
 (SELECT id FROM categorias WHERE nombre = 'Smartphones'), 'iphone13.jpg'),
('Samsung Galaxy S21', 'Samsung Galaxy S21 5G 128GB', 699.99, 12, 
 (SELECT id FROM categorias WHERE nombre = 'Smartphones'), 'galaxy_s21.jpg')
ON DUPLICATE KEY UPDATE 
precio = VALUES(precio),
stock = VALUES(stock);

-- ============================================
-- CONSULTAS DE VERIFICACIÓN
-- ============================================

-- Mostrar información de la base de datos creada
SELECT '========================================' AS '';
SELECT 'BASE DE DATOS CREADA CORRECTAMENTE' AS 'MENSAJE';
SELECT '========================================' AS '';

-- Mostrar tablas creadas
SELECT COUNT(*) AS 'Total de tablas creadas' FROM information_schema.tables 
WHERE table_schema = 'tienda_online';

-- Mostrar usuarios registrados
SELECT '----------------------------------------' AS '';
SELECT 'USUARIOS REGISTRADOS' AS 'TABLA:';
SELECT '----------------------------------------' AS '';
SELECT id, nombre, apellidos, email, telefono, 
       CASE WHEN verified = 1 THEN 'Sí' ELSE 'No' END AS 'Email Verificado',
       DATE(fecha_registro) AS 'Fecha Registro'
FROM usuarios 
ORDER BY fecha_registro DESC;

-- Mostrar estadísticas de usuarios por rol
SELECT '----------------------------------------' AS '';
SELECT 'ESTADÍSTICAS DE USUARIOS' AS '';
SELECT '----------------------------------------' AS '';
SELECT 
  r.nombre AS 'Rol',
  COUNT(u.id) AS 'Cantidad',
  CONCAT(ROUND(COUNT(u.id) * 100.0 / (SELECT COUNT(*) FROM usuarios), 2), '%') AS 'Porcentaje'
FROM roles r
LEFT JOIN usuarios u ON r.id = u.rol_id
GROUP BY r.id, r.nombre;

-- Mostrar resumen general
SELECT '----------------------------------------' AS '';
SELECT 'RESUMEN GENERAL DE LA TIENDA' AS '';
SELECT '----------------------------------------' AS '';
SELECT 
  (SELECT COUNT(*) FROM usuarios) AS 'Total Usuarios',
  (SELECT COUNT(*) FROM usuarios WHERE verified = 1) AS 'Usuarios Verificados',
  (SELECT COUNT(*) FROM productos) AS 'Total Productos',
  (SELECT COUNT(*) FROM categorias) AS 'Total Categorías',
  (SELECT COUNT(*) FROM pedidos) AS 'Total Pedidos',
  (SELECT COUNT(*) FROM transportistas) AS 'Total Transportistas';

-- ============================================
-- EJEMPLO DE CONSULTA PARA REGISTRO DE NUEVO CLIENTE
-- ============================================
/*
-- Consulta PHP/MySQLi para registrar un nuevo cliente:
-- 
-- INSERT INTO usuarios (
--   nombre, apellidos, email, telefono, password, 
--   direccion, ciudad, codigo_postal, fecha_nacimiento, 
--   rol_id, verified, fecha_registro
-- ) VALUES (
--   '$nombre', '$apellidos', '$email', '$telefono', '$hashed_password', 
--   '$direccion', '$ciudad', '$cp', '$fecha_nacimiento', 
--   2, FALSE, NOW()
-- )
*/