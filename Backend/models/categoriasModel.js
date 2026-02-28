const db = require('./db'); // Conexión a la base de datos

class Category {
    constructor(id, nombre, descripcion) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
    }

    // Obtener todas las categorías
    static async getAll() {
        const sql = `SELECT * FROM categorias`;
        return new Promise((resolve, reject) => {
            db.query(sql, (err, results) => {
                if (err) return reject(err);
                resolve(results.map(row => new Category(row.id, row.nombre, row.descripcion)));
            });
        });
    }

    // Obtener categoría por ID
    static async getById(id) {
        const sql = `SELECT * FROM categorias WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null);
                const row = results[0];
                resolve(new Category(row.id, row.nombre, row.descripcion));
            });
        });
    }

    // Crear una nueva categoría
    async save() {
        const sql = `INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)`;
        return new Promise((resolve, reject) => {
            db.query(sql, [this.nombre, this.descripcion], (err, result) => {
                if (err) return reject(err);
                this.id = result.insertId; // Asignar el ID generado
                resolve(this);
            });
        });
    }

    // Actualizar una categoría existente
    async update() {
        const sql = `UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [this.nombre, this.descripcion, this.id], (err) => {
                if (err) return reject(err);
                resolve(this);
            });
        });
    }

    // Eliminar categoría por ID
    static async deleteById(id) {
        const sql = `DELETE FROM categorias WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err) => {
                if (err) return reject(err);
                resolve(true);
            });
        });
    }
}

module.exports = Category;