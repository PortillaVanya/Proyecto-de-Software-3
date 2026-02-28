const db = require('./db'); // Conexión a la base de datos
const bcrypt = require('bcrypt'); // Para hashear contraseñas

class User {
    constructor(id, nombre, apellidos, email, telefono, password, rol_id) {
        this.id = id;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.email = email;
        this.telefono = telefono;
        this.password = password; // La contraseña será hasheada antes de guardar
        this.rol_id = rol_id;
    }

    // Verificar si el email o teléfono ya existen en la base de datos
    static async isUnique(email, telefono) {
        const sql = `SELECT * FROM usuarios WHERE email = ? OR telefono = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [email, telefono], (err, results) => {
                if (err) return reject(err);
                resolve(results.length === 0); // True si no hay registros con estos datos
            });
        });
    }


    // Obtener todos los usuarios
    static async getAll() {
        const sql = `SELECT id, nombre, apellidos, email, telefono, rol_id FROM usuarios`;
        return new Promise((resolve, reject) => {
            db.query(sql, (err, results) => {
                if (err) return reject(err);
                resolve(results.map(row => new User(
                    row.id, row.nombre, row.apellidos, row.email, row.telefono, row.rol_id
                )));
            });
        });
    }

    // Obtener un usuario por ID
    static async getById(id) {
        const sql = `SELECT id, nombre, apellidos, email, telefono, rol_id FROM usuarios WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null);
                const row = results[0];
                resolve(new User(row.id, row.nombre, row.apellidos, row.email, row.telefono, row.rol_id));
            });
        });
    }

    static async getByEmail(email) {
        const sql = `SELECT * FROM usuarios WHERE email = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [email], (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null); // Usuario no encontrado
                const row = results[0];
                resolve(new User(row.id, row.nombre, row.apellidos, row.email, row.telefono, row.password, row.rol_id));
            });
        });
    }

    // Crear un nuevo usuario
    async save() {
        const sql = `INSERT INTO usuarios (nombre, apellidos, email, telefono, password, rol_id) 
                     VALUES (?, ?, ?, ?, ?, ?)`;

        // Hashear la contraseña antes de guardarla
        const saltRounds = 10;
        this.password = await bcrypt.hash(this.password, saltRounds);


        return new Promise((resolve, reject) => {
            db.query(
                sql,
                [this.nombre, this.apellidos, this.email, this.telefono, this.password, this.rol_id],
                (err, result) => {
                    if (err) return reject(err);
                    this.id = result.insertId; // Asignar el ID generado
                    resolve(this);
                }
            );
        });
    }

    // Actualizar un usuario existente
    async update() {
        const sql = `UPDATE usuarios SET nombre = ?, apellidos = ?, email = ?, telefono = ?, rol_id = ? 
                     WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(
                sql,
                [this.nombre, this.apellidos, this.email, this.telefono, this.rol_id, this.id],
                (err) => {
                    if (err) return reject(err);
                    resolve(this);
                }
            );
        });
    }

    // Eliminar un usuario por ID
    static async deleteById(id) {
        const sql = `DELETE FROM usuarios WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err) => {
                if (err) return reject(err);
                resolve(true);
            });
        });
    }
}

module.exports = User;