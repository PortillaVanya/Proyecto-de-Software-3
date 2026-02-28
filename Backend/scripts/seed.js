const db = require('../models/db');
const bcrypt = require('bcrypt');

function query(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

async function ensureRoles() {
  await query('INSERT IGNORE INTO roles (nombre) VALUES (?)', ['admin']);
  await query('INSERT IGNORE INTO roles (nombre) VALUES (?)', ['cliente']);
  const roles = await query('SELECT id, nombre FROM roles');
  const admin = roles.find(r => r.nombre === 'admin');
  const cliente = roles.find(r => r.nombre === 'cliente');
  return { adminId: admin?.id, clienteId: cliente?.id };
}

async function ensureCategorias() {
  const categorias = [
    ['Laptops', 'Computadores portátiles'],
    ['Accesorios', 'Periféricos y accesorios'],
    ['Componentes', 'Partes y hardware']
  ];
  for (const [nombre, descripcion] of categorias) {
    await query('INSERT IGNORE INTO categorias (nombre, descripcion) VALUES (?, ?)', [nombre, descripcion]);
  }
  const rows = await query('SELECT id, nombre FROM categorias');
  const map = {};
  rows.forEach(r => map[r.nombre] = r.id);
  return map;
}

async function ensureAdminUser(adminRoleId) {
  const email = 'admin@tienda.local';
  const telefono = '3000000000';
  const existing = await query('SELECT id FROM usuarios WHERE email = ? OR telefono = ?', [email, telefono]);
  if (existing.length) {
    return existing[0].id;
  }
  const passwordPlain = 'Admin123!';
  const hash = await bcrypt.hash(passwordPlain, 10);
  const res = await query(
    'INSERT INTO usuarios (nombre, apellidos, email, telefono, password, rol_id) VALUES (?, ?, ?, ?, ?, ?)',
    ['Admin', 'Tienda', email, telefono, hash, adminRoleId]
  );
  return res.insertId;
}

async function ensureTransportistas() {
  await query('INSERT IGNORE INTO transportistas (nombre) VALUES (?)', ['Rapidisimo']);
  await query('INSERT IGNORE INTO transportistas (nombre) VALUES (?)', ['Envios S.A.']);
}

async function ensureProductos(categoriasMap) {
  const productos = [
    ['Laptop Pro 15', 'Laptop para alto rendimiento', 4500.00, 10, 'Laptops', 'http://localhost:4000/images/laptop_pro.jpg'],
    ['Mouse Gamer', 'Mouse óptico con RGB', 120.00, 50, 'Accesorios', 'http://localhost:4000/images/mouse_gamer.jpg'],
    ['SSD 1TB', 'Disco de estado sólido 1TB', 300.00, 40, 'Componentes', 'http://localhost:4000/images/ssd_1tb.jpg'],
  ];
  for (const [nombre, descripcion, precio, stock, categoriaNombre, imagen_url] of productos) {
    const categoria_id = categoriasMap[categoriaNombre];
    if (!categoria_id) continue;
    // Evitar duplicados por nombre
    const exists = await query('SELECT id FROM productos WHERE nombre = ?', [nombre]);
    if (exists.length) continue;
    await query(
      'INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id, imagen_url) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, descripcion, precio, stock, categoria_id, imagen_url]
    );
  }
}

async function main() {
  try {
    console.log('Sembrando datos iniciales...');
    const { adminId } = await ensureRoles();
    const categoriasMap = await ensureCategorias();
    await ensureTransportistas();
    const adminUserId = await ensureAdminUser(adminId);
    await ensureProductos(categoriasMap);
    console.log('Seed completado. Admin:', adminUserId);
    process.exit(0);
  } catch (err) {
    console.error('Fallo en seed:', err);
    process.exit(1);
  }
}

main();
