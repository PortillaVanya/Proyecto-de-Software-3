const Envio = require('../models/envioModel');

// Obtener todos los envíos
exports.getAllEnvios = (req, res) => {
    Envio.getAll((err, results) => {
        if (err) {
            console.error('Error al obtener envíos:', err);
            return res.status(500).json({ error: 'Error en el servidor' });
        }
        res.json(results);
    });
};

// Obtener un envío por ID
exports.getEnvioById = (req, res) => {
    const { id } = req.params;

    Envio.getById(id, (err, results) => {
        if (err) {
            console.error('Error al obtener envío:', err);
            return res.status(500).json({ error: 'Error en el servidor' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Envío no encontrado' });
        }
        res.json(results[0]);
    });
};

// Crear un nuevo envío
exports.createEnvio = (req, res) => {
    const { pedido_id, direccion_envio, transportista_id } = req.body;

    if (!pedido_id || !direccion_envio || !transportista_id) {
        return res.status(400).json({ error: 'Datos incompletos' });
    }

    Envio.create(pedido_id, direccion_envio, transportista_id, (err, result) => {
        if (err) {
            console.error('Error al registrar envío:', err.message || err);
            return res.status(400).json({ error: err.message || 'Error en el servidor' });
        }

        res.status(201).json({ message: 'Envío registrado', envio_id: result.insertId });
    });
};


exports.updateEnvio = (req, res) => {
    const { id } = req.params; // ID del envío
    const { estado, transportista_id } = req.body; // Nuevos valores

    Envio.updateEnvio(id, estado, transportista_id, (err, result) => {
        if (err) {
            console.error('Error al actualizar envío:', err.message || err);
            return res.status(400).json({ error: err.message || 'Error en el servidor' });
        }

        res.json({ message: 'Envío actualizado correctamente' });
    });
};

// Eliminar un envío por ID
exports.deleteEnvio = (req, res) => {
    const { id } = req.params;

    Envio.deleteById(id, (err, result) => {
        if (err) {
            console.error('Error al eliminar envío:', err.message || err);
            return res.status(500).json({ error: err.message || 'Error en el servidor' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Envío no encontrado' });
        }

        res.json({ message: 'Envío eliminado con éxito' });
    });
};