const db = require('./db');

class CarritoCompras {
    constructor(id, usuario_id, producto_id, cantidad, nombre, precio, imagen_url) {
        this.id = id;
        this.usuario_id = usuario_id;
        this.producto_id = producto_id;
        this.cantidad = cantidad;
        this.nombre = nombre;
        this.precio = precio;
        this.imagen_url = imagen_url;
    }

    // Obtener todos los productos del carrito
    static async getAll() {
        const sql = `
            SELECT carrito_compras.id, carrito_compras.usuario_id, carrito_compras.producto_id, carrito_compras.cantidad, 
                   productos.nombre, productos.precio, productos.imagen_url
            FROM carrito_compras
            JOIN productos ON carrito_compras.producto_id = productos.id
        `;

        return new Promise((resolve, reject) => {
            db.query(sql, (err, results) => {
                if (err) return reject(err);
                const carritos = results.map(row => new CarritoCompras(
                    row.id, row.usuario_id, row.producto_id, row.cantidad,
                    row.nombre, row.precio, row.imagen_url
                ));
                resolve(carritos);
            });
        });
    }

    // Obtener productos del carrito por usuario
    static async getByUser(usuario_id) {
        const sql = `
            SELECT carrito_compras.id, carrito_compras.usuario_id, carrito_compras.producto_id, carrito_compras.cantidad, 
                   productos.nombre, productos.precio, productos.imagen_url
            FROM carrito_compras
            JOIN productos ON carrito_compras.producto_id = productos.id
            WHERE carrito_compras.usuario_id = ?
        `;

        return new Promise((resolve, reject) => {
            db.query(sql, [usuario_id], (err, results) => {
                if (err) return reject(err);
                console.log("Resultados de la consulta SQL en getByUser:", results);
                const carritos = results.map(row => new CarritoCompras(
                    row.id, row.usuario_id, row.producto_id, row.cantidad,
                    row.nombre, row.precio, row.imagen_url
                ));
                resolve(carritos);
            });
        });
    }

    // Agregar producto al carrito
static async add(usuario_id, producto_id, cantidad) {
    const sql = `
        INSERT INTO carrito_compras (usuario_id, producto_id, cantidad, fecha_creacion)
        VALUES (?, ?, ?, NOW())
        ON DUPLICATE KEY UPDATE cantidad = cantidad + VALUES(cantidad)
    `;

    console.log(`Ejecutando consulta: ${sql} con valores [${usuario_id}, ${producto_id}, ${cantidad}]`);

    return new Promise((resolve, reject) => {
        db.query(sql, [usuario_id, producto_id, cantidad], (err, result) => {
            if (err) {
                console.error("Error en la consulta SQL:", err.sqlMessage || err);
                return reject(err);
            }
            console.log("Producto actualizado/agregado al carrito:", result.insertId);
            resolve(result.insertId);
        });
    });
}

    // Eliminar producto del carrito por ID
    static async remove(id) {
        const sql = `DELETE FROM carrito_compras WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err) => {
                if (err) return reject(err);
                resolve(true);
            });
        });
    }
}

module.exports = CarritoCompras;
