const db = require('./db');

class Pago {
    constructor(id, pedidoId, metodoPago, estado, monto) {
        this.id = id;
        this.pedidoId = pedidoId;
        this.metodoPago = metodoPago;
        this.estado = estado;
        this.monto = monto;
    }

    // Crear un nuevo pago
    static create(pedidoId, metodoPago, callback) {
        const sqlPedido = `SELECT estado, total FROM pedidos WHERE id = ?`;

        db.query(sqlPedido, [pedidoId], (err, results) => {
            if (err) return callback(err);

            if (results.length === 0) {
                return callback(new Error('El pedido no existe'));
            }

            const { estado, total } = results[0];

            if (estado !== 'pendiente') {
                return callback(new Error('El pedido no está pendiente'));
            }

            // Insertar el pago
            const sqlInsertPago = `
                INSERT INTO pagos (pedido_id, metodo_pago, estado, monto)
                VALUES (?, ?, 'pendiente', ?)
            `;

            db.query(sqlInsertPago, [pedidoId, metodoPago, total], callback);
        });
    }

    // Obtener todos los pagos
    static getAll(callback) {
        const sql = `SELECT * FROM pagos`;
        db.query(sql, callback);
    }

    // Obtener pagos por pedido
    static getByPedidoId(pedidoId, callback) {
        const sql = `SELECT * FROM pagos WHERE pedido_id = ?`;
        db.query(sql, [pedidoId], callback);
    }

    // Actualizar el estado del pago
    static updateEstado(id, estado, callback) {
        const sqlPago = `SELECT pedido_id FROM pagos WHERE id = ?`;
    
        db.query(sqlPago, [id], (err, results) => {
            if (err) return callback(err);
    
            if (results.length === 0) {
                return callback(new Error('Pago no encontrado'));
            }
    
            const pedidoId = results[0].pedido_id;
    
            // Actualizar el estado del pago
            const sqlUpdatePago = `UPDATE pagos SET estado = ? WHERE id = ?`;
    
            db.query(sqlUpdatePago, [estado, id], (err) => {
                if (err) return callback(err);
    
                if (estado === 'completado') {
                    // Actualizar el estado del pedido a 'pagado'
                    const sqlUpdatePedido = `
                        UPDATE pedidos SET estado = 'pagado' WHERE id = ?
                    `;
    
                    db.query(sqlUpdatePedido, [pedidoId], (err) => {
                        if (err) return callback(err);
    
                        // Crear un registro en la tabla 'envios'
                        const sqlInsertEnvio = `
                            INSERT INTO envios (pedido_id, fecha_envio, estado, transportista_id)
                            VALUES (?, NOW(), 'pendiente', NULL)
                        `;
    
                        db.query(sqlInsertEnvio, [pedidoId], (err) => {
                            if (err) {
                                console.error('Error al insertar el envío:', err);
                                return callback(err);
                            }
    
                            callback(null, { message: 'Estado del pago actualizado y envío registrado' });
                        });
                    });
                } else {
                    callback(null, { message: 'Estado del pago actualizado' });
                }
            });
        });
    };
}

module.exports = Pago;