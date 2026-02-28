const db = require('./db');

class Envio {
    constructor(id, pedidoId, direccionEnvio, estado, transportistaId) {
        this.id = id;
        this.pedidoId = pedidoId;
        this.direccionEnvio = direccionEnvio;
        this.estado = estado;
        this.transportistaId = transportistaId;
    }

    // Obtener todos los envíos
    static getAll(callback) {
        const sql = `
            SELECT e.id, e.pedido_id, e.direccion_envio, e.estado, t.nombre AS transportista
            FROM envios e
            LEFT JOIN transportistas t ON e.transportista_id = t.id
        `;
        db.query(sql, callback);
    }

    // Obtener un envío por ID
    static getById(id, callback) {
        const sql = `
            SELECT e.id, e.pedido_id, e.direccion_envio, e.estado, t.nombre AS transportista
            FROM envios e
            LEFT JOIN transportistas t ON e.transportista_id = t.id
            WHERE e.id = ?
        `;
        db.query(sql, [id], callback);
    }

    // Crear un nuevo envío
    static create(pedidoId, direccionEnvio, transportistaId, callback) {
        // Validar que el pedido exista y su estado sea 'pagado'
        const sqlPedido = `SELECT estado FROM pedidos WHERE id = ?`;

        db.query(sqlPedido, [pedidoId], (err, results) => {
            if (err) return callback(err);

            if (results.length === 0) {
                return callback(new Error('El pedido no existe'));
            }

            if (results[0].estado !== 'pagado') {
                return callback(new Error('El pedido no está pagado'));
            }

            // Insertar el envío
            const sql = `
                INSERT INTO envios (pedido_id, direccion_envio, estado, transportista_id)
                VALUES (?, ?, 'pendiente', ?)
            `;

            db.query(sql, [pedidoId, direccionEnvio, transportistaId], callback);
        });
    }ñ


    // Actualizar el estado de un envío
    static updateEnvio(id, estado, transportistaId, callback) {
        const estadosValidos = ['pendiente', 'en tránsito', 'entregado'];
    
        // Validar que el estado es válido
        if (!estadosValidos.includes(estado)) {
            return callback(new Error('Estado no válido'));
        }
    
        // Construir la consulta para actualizar el estado y opcionalmente el transportista
        const sql = `
            UPDATE envios 
            SET estado = ?, transportista_id = ? 
            WHERE id = ?
        `;
    
        // Ejecutar la consulta SQL
        db.query(sql, [estado, transportistaId || null, id], (err, result) => {
            if (err) {
                console.error('Error al actualizar envío:', err);
                return callback(err);
            }
    
            if (result.affectedRows === 0) {
                return callback(new Error('Envío no encontrado'));
            }
    
            callback(null, { message: 'Envío actualizado correctamente' });
        });
    }

    // Eliminar un envío por ID
    static deleteById(id, callback) {
        const sql = `DELETE FROM envios WHERE id = ?`;
        db.query(sql, [id], callback);
    }
}

module.exports = Envio;
