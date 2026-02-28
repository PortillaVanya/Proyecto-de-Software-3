const db = require('./db'); // Conexión a la base de datos

class Role {
    constructor(id, nombre) {
        this.id = id;
        this.nombre = nombre;
    }

    // Obtener todos los roles
    static async getAll() {
        const sql = `SELECT * FROM roles`;
        return new Promise((resolve, reject) => {
            db.query(sql, (err, results) => {
                if (err) return reject(err);
                resolve(results.map(row => new Role(row.id, row.nombre)));
            });
        });
    }

    // Obtener un rol por ID
    static async getById(id) {
        const sql = `SELECT * FROM roles WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null); // Retorna null si no se encuentra el rol
                const row = results[0];
                resolve(new Role(row.id, row.nombre));
            });
        });
    }

    // Crear un nuevo rol
    async save() {
        const sql = `INSERT INTO roles (nombre) VALUES (?)`;
        return new Promise((resolve, reject) => {
            db.query(sql, [this.nombre], (err, result) => {
                if (err) return reject(err);
                this.id = result.insertId; // Asignar el ID generado
                resolve(this);
            });
        });
    }

    // Actualizar un rol existente
    async update() {
        const sql = `UPDATE roles SET nombre = ? WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [this.nombre, this.id], (err) => {
                if (err) return reject(err);
                resolve(this);
            });
        });
    }

    // Eliminar un rol por ID
    static async deleteById(id) {
        const sql = `DELETE FROM roles WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err) => {
                if (err) return reject(err);
                resolve(true);
            });
        });
    }
}

module.exports = Role;