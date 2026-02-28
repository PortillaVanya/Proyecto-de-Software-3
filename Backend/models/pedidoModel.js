const db = require('./db');

class Pedido {
    constructor(id, usuario_id, fecha, total, direccion_envio, estado) {
        this.id = id;
        this.usuario_id = usuario_id;
        this.fecha = fecha || new Date(); // Fecha automática si no se proporciona
        this.total = total || 0;         // Total inicial es 0
        this.direccion_envio = direccion_envio;
        this.estado = estado || 'pendiente'; // Estado inicial: pendiente
    }

    // Obtener todos los pedidos
    static async getAll() {
        const sql = `SELECT * FROM pedidos`;
        return new Promise((resolve, reject) => {
            db.query(sql, (err, results) => {
                if (err) return reject(err);
                resolve(results.map(row => new Pedido(
                    row.id, row.usuario_id, row.fecha, row.total, row.direccion_envio, row.estado
                )));
            });
        });
    }

    // Obtener un pedido por ID
    static async getById(id) {
        const sql = `SELECT * FROM pedidos WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null);
                const row = results[0];
                resolve(new Pedido(row.id, row.usuario_id, row.fecha, row.total, row.direccion_envio, row.estado));
            });
        });
    }

    // Crear un nuevo pedido
    async save() {
        const sql = `INSERT INTO pedidos (usuario_id, fecha, total, direccion_envio, estado)
                     VALUES (?, ?, ?, ?, ?)`;
        return new Promise((resolve, reject) => {
            db.query(sql, [this.usuario_id, this.fecha, this.total, this.direccion_envio, this.estado], (err, result) => {
                if (err) return reject(err);
                this.id = result.insertId; // Asignar el ID generado
                resolve(this);
            });
        });
    }

    // Actualizar un pedido existente
    async update() {
        const sql = `UPDATE pedidos SET total = ?, estado = ? WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [this.total, this.estado, this.id], (err) => {
                if (err) return reject(err);
                resolve(this);
            });
        });
    }

    // Calcular el total sumando los subtotales de los detalles de pedido
    static async calculateTotal(pedido_id) {
        const sql = `SELECT SUM(subtotal) AS total FROM detalle_pedido WHERE pedido_id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [pedido_id], (err, results) => {
                if (err) return reject(err);
                resolve(results[0]?.total || 0); // Si no hay subtotales, devuelve 0
            });
        });
    }

    // Actualizar total automáticamente
    static async updateTotal(pedido_id) {
        try {
            const total = await Pedido.calculateTotal(pedido_id); // Calcula el total
            const sql = `UPDATE pedidos SET total = ? WHERE id = ?`;

            return new Promise((resolve, reject) => {
                db.query(sql, [total, pedido_id], (err) => {
                    if (err) return reject(err);
                    resolve(true);
                });
            });
        } catch (error) {
            throw new Error(`Error al actualizar el total: ${error.message}`);
        }
    }
}

module.exports = Pedido;