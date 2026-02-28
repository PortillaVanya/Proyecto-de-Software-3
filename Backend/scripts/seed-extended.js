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
  rows.forEach(r => { map[r.nombre] = r.id; });
  return map;
}

async function ensureAdminUser(adminRoleId) {
  const email = 'admin@tienda.local';
  const telefono = '3000000000';
  const existing = await query('SELECT id FROM usuarios WHERE email = ? OR telefono = ?', [email, telefono]);
  if (existing.length) {
    return existing[0].id;
  }
  const hash = await bcrypt.hash('Admin123!', 10);
  const res = await query(
    'INSERT INTO usuarios (nombre, apellidos, email, telefono, password, rol_id) VALUES (?, ?, ?, ?, ?, ?)',
    ['Admin', 'Tienda', email, telefono, hash, adminRoleId]
  );
  return res.insertId;
}

async function ensureClientUser(clienteRoleId) {
  const email = 'cliente@tienda.local';
  const telefono = '3000000001';
  const existing = await query('SELECT id FROM usuarios WHERE email = ? OR telefono = ?', [email, telefono]);
  if (existing.length) {
    return existing[0].id;
  }
  const hash = await bcrypt.hash('Cliente123!', 10);
  const res = await query(
    'INSERT INTO usuarios (nombre, apellidos, email, telefono, password, rol_id) VALUES (?, ?, ?, ?, ?, ?)',
    ['Cliente', 'Demo', email, telefono, hash, clienteRoleId]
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
    ['Teclado Mecánico', 'Teclado con switches azules', 180.00, 35, 'Accesorios', 'http://localhost:4000/images/teclado_mecanico.jpg'],
    ['Monitor 24"', 'Monitor Full HD 24 pulgadas', 700.00, 20, 'Componentes', 'http://localhost:4000/images/monitor_24.jpg']
  ];
  for (const [nombre, descripcion, precio, stock, categoriaNombre, imagen_url] of productos) {
    const categoria_id = categoriasMap[categoriaNombre];
    if (!categoria_id) continue;
    const exists = await query('SELECT id FROM productos WHERE nombre = ?', [nombre]);
    if (exists.length) continue;
    await query(
      'INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id, imagen_url) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, descripcion, precio, stock, categoria_id, imagen_url]
    );
  }
}

async function ensureCartForClient(clienteUserId) {
  const prod = await query('SELECT id FROM productos WHERE nombre = ?', ['Mouse Gamer']);
  if (!prod.length) return;
  const productoId = prod[0].id;
  await query(
    'INSERT IGNORE INTO carrito_compras (usuario_id, producto_id, cantidad, fecha_creacion) VALUES (?, ?, ?, NOW())',
    [clienteUserId, productoId, 2]
  );
}

async function ensureOrderForClient(clienteUserId) {
  // Crear pedido confirmado con dirección
  const direccion = 'Calle 123 #45-67, Ciudad Demo';
  const resPedido = await query(
    'INSERT INTO pedidos (usuario_id, fecha, total, direccion_envio, estado) VALUES (?, NOW(), 0, ?, ?)',
    [clienteUserId, direccion, 'confirmado']
  );
  const pedidoId = resPedido.insertId;

  // Usar dos productos
  const mouse = await query('SELECT id, precio FROM productos WHERE nombre = ?', ['Mouse Gamer']);
  const ssd = await query('SELECT id, precio FROM productos WHERE nombre = ?', ['SSD 1TB']);
  if (!mouse.length || !ssd.length) return;
  const m = mouse[0], s = ssd[0];

  // Insertar detalles
  const det1Subtotal = Number(m.precio) * 1;
  const det2Subtotal = Number(s.precio) * 1;
  await query(
    'INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio) VALUES (?, ?, ?, ?)',
    [pedidoId, m.id, 1, m.precio]
  );
  await query(
    'INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio) VALUES (?, ?, ?, ?)',
    [pedidoId, s.id, 1, s.precio]
  );

  // Actualizar total de pedido
  const total = det1Subtotal + det2Subtotal;
  await query('UPDATE pedidos SET total = ? WHERE id = ?', [total, pedidoId]);

  // Insertar pago completado
  await query(
    'INSERT INTO pagos (pedido_id, metodo_pago, estado, monto) VALUES (?, ?, ?, ?)',
    [pedidoId, 'tarjeta_credito', 'completado', total]
  );

  // Crear envio pendiente con transportista por defecto
  const t = await query('SELECT id FROM transportistas LIMIT 1');
  const transportistaId = t.length ? t[0].id : null;
  await query(
    'INSERT INTO envios (pedido_id, direccion_envio, estado, transportista_id, fecha_envio) VALUES (?, ?, ?, ?, NOW())',
    [pedidoId, direccion, 'pendiente', transportistaId]
  );
}

async function main() {
  try {
    const { adminId, clienteId } = await ensureRoles();
    const categoriasMap = await ensureCategorias();
    await ensureTransportistas();
    const adminUserId = await ensureAdminUser(adminId);
    const clientUserId = await ensureClientUser(clienteId);
    await ensureProductos(categoriasMap);
    await ensureCartForClient(clientUserId);
    await ensureOrderForClient(clientUserId);
    console.log('Seed completado', { adminUserId, clientUserId });
    process.exit(0);
  } catch (err) {
    console.error('Fallo en seed', err);
    process.exit(1);
  }
}

main();
