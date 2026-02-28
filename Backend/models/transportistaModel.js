const db = require('./db'); // Conexión a la base de datos

class Transportista {
    constructor(id, nombre) {
        this.id = id;
        this.nombre = nombre;
    }

    // Obtener todos los transportistas
    static async getAll() {
        const sql = `SELECT * FROM transportistas`;
        return new Promise((resolve, reject) => {
            db.query(sql, (err, results) => {
                if (err) return reject(err);
                resolve(results.map(row => new Transportista(row.id, row.nombre)));
            });
        });
    }

    // Obtener un transportista por ID
    static async getById(id) {
        const sql = `SELECT * FROM transportistas WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null);
                const row = results[0];
                resolve(new Transportista(row.id, row.nombre));
            });
        });
    }

    // Crear un nuevo transportista
    async save() {
        const sql = `INSERT INTO transportistas (nombre) VALUES (?)`;
        return new Promise((resolve, reject) => {
            db.query(sql, [this.nombre], (err, result) => {
                if (err) return reject(err);
                this.id = result.insertId; // Asignar el ID generado
                resolve(this);
            });
        });
    }
    

    // Actualizar un transportista existente
    async update() {
        const sql = `UPDATE transportistas SET nombre = ? WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [this.nombre, this.id], (err) => {
                if (err) return reject(err);
                resolve(this);
            });
        });
    }

    // Eliminar un transportista por ID
    static async deleteById(id) {
        const sql = `DELETE FROM transportistas WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err) => {
                if (err) return reject(err);
                resolve(true);
            });
        });
    }
}

module.exports = Transportista;