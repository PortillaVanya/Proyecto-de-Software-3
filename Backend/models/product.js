const db = require('./db');

class Product {
    constructor(id, nombre, descripcion, precio, stock, categoria_id, categoria, imagen_url) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.stock = stock;
        this.categoria_id = categoria_id;
        this.categoria= categoria, 
        this.imagen_url = imagen_url;
    }


static async getAll() {
    const sql = `
        SELECT productos.*, categorias.nombre AS categoria
        FROM productos
        JOIN categorias ON productos.categoria_id = categorias.id
    `;
    return new Promise((resolve, reject) => {
        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results.map(row => new Product(
                row.id, row.nombre, row.descripcion, row.precio, row.stock, row.categoria_id, row.categoria, row.imagen_url // ✅ Orden correcto
            )));
        });
    });
}

    // Obtener producto por ID
static async getById(id) {
    const sql = `
        SELECT productos.*, categorias.nombre AS categoria
        FROM productos
        JOIN categorias ON productos.categoria_id = categorias.id
        WHERE productos.id = ?
    `;
    return new Promise((resolve, reject) => {
        db.query(sql, [id], (err, results) => {
            if (err) return reject(err);
            if (results.length === 0) return resolve(null);
            const row = results[0];
            resolve(new Product(row.id, row.nombre, row.descripcion, row.precio, row.stock, row.categoria_id, row.categoria, row.imagen_url)); // ✅ Orden correcto
        });
    });
}
    // Crear un nuevo producto
    async save() {
        const sql = `
            INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id, imagen_url)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
            console.log("Valores a insertar:", this.nombre, this.descripcion, this.precio, this.stock, this.categoria_id, this.imagen_url);


        return new Promise((resolve, reject) => {
            db.query(sql, [this.nombre, this.descripcion, this.precio, this.stock, this.categoria_id, this.imagen_url], (err, result) => {
                if (err) return reject(err);
                this.id = result.insertId; // Actualizar el ID del producto creado
                resolve(this);
            });
        });
    }

    // Actualizar un producto existente
    async update() {
        const sql = `
            UPDATE productos
            SET nombre = ?, descripcion = ?, precio = ?, stock = ?, categoria_id = ?, imagen_url = ?
            WHERE id = ?
        `;
        return new Promise((resolve, reject) => {
            db.query(sql, [this.nombre, this.descripcion, this.precio, this.stock, this.categoria_id, this.imagen_url, this.id], (err) => {
                if (err) return reject(err);
                resolve(this);
            });
        });
    }

    // Eliminar un producto
    static async deleteById(id) {
        const sql = 'DELETE FROM productos WHERE id = ?';
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err) => {
                if (err) return reject(err);
                resolve(true);
            });
        });
    }
}

module.exports = Product;