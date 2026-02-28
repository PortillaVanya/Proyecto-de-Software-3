const Pago = require('../models/pagoModel');

// Crear un nuevo pago
exports.crearPago = (req, res) => {
    const { pedido_id, metodo_pago } = req.body;

    if (!pedido_id || !metodo_pago) {
        return res.status(400).json({ error: 'Datos incompletos' });
    }

    Pago.create(pedido_id, metodo_pago, (err, result) => {
        if (err) {
            console.error('Error al registrar pago:', err.message || err);
            return res.status(400).json({ error: err.message || 'Error en el servidor' });
        }
        res.status(201).json({ message: 'Pago registrado', pago_id: result.insertId });
    });
};

// Obtener todos los pagos
exports.getAllPagos = (req, res) => {
    Pago.getAll((err, results) => {
        if (err) {
            console.error('Error al obtener pagos:', err);
            return res.status(500).json({ error: 'Error en el servidor' });
        }
        res.json(results);
    });
};

// Obtener pago por pedido
exports.obtenerPagoPorPedido = (req, res) => {
    const { pedido_id } = req.params;

    Pago.getByPedidoId(pedido_id, (err, results) => {
        if (err) {
            console.error('Error al obtener pagos:', err);
            return res.status(500).json({ error: 'Error en el servidor' });
        }

        if (results.length === 0) {
            return res.status(404).json({ error: 'No se encontraron pagos para este pedido' });
        }

        res.json(results);
    });
};

// Actualizar estado de un pago
exports.actualizarEstadoPago = (req, res) => {
    const { id } = req.params;
    const { estado } = req.body;

    if (!estado) {
        return res.status(400).json({ error: 'El estado es obligatorio' });
    }

    Pago.updateEstado(id, estado, (err, result) => {
        if (err) {
            console.error('Error al actualizar estado del pago:', err.message || err);
            return res.status(400).json({ error: err.message || 'Error en el servidor' });
        }

        res.json({ message: 'Estado del pago actualizado correctamente' });
    });
};