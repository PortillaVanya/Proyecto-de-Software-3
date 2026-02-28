const DetallePedido = require('../models/detallePedidoModel'); // Importar el modelo
const Pedido = require('../models/pedidoModel'); // Importa el modelo Pedido

// Obtener todos los detalles de pedidos
exports.getAllDetalles = async (req, res) => {
    try {
        const detalles = await DetallePedido.getAll(); // Obtener todos los detalles
        res.json(detalles);
    } catch (error) {
        console.error('Error al obtener los detalles de pedidos:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Obtener detalles por ID de pedido
exports.getDetallesByPedidoId = async (req, res) => {
    try {
        const { pedido_id } = req.params;
        const detalles = await DetallePedido.getByPedidoId(pedido_id); // Obtener detalles por ID de pedido
        if (detalles.length === 0) {
            return res.status(404).json({ error: 'Detalles no encontrados para este pedido' });
        }
        res.json(detalles);
    } catch (error) {
        console.error('Error al obtener los detalles por pedido_id:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Crear un nuevo detalle de pedido
exports.createDetalle = async (req, res) => {
    try {
        const { pedido_id, producto_id, cantidad } = req.body;

        if (!pedido_id || !producto_id || !cantidad) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios (pedido_id, producto_id, cantidad)' });
        }

        const nuevoDetalle = new DetallePedido(null, pedido_id, producto_id, cantidad, null, null);
        const detalleGuardado = await nuevoDetalle.save(); // Guarda el detalle de pedido

        // Actualizar el total del pedido
        await Pedido.updateTotal(pedido_id);

        res.status(201).json({ message: 'Detalle de pedido creado y total del pedido actualizado', id: detalleGuardado.id });
    } catch (error) {
        console.error('Error al crear el detalle de pedido:', error);
        res.status(500).json({ error: error.message || 'Error en el servidor' });
    }
};

// Actualizar un detalle de pedido por ID
exports.updateDetalle = async (req, res) => {
    try {
        const { id } = req.params;
        const { cantidad } = req.body;

        const detalle = await DetallePedido.getByPedidoId(id); // Verifica si existe el detalle
        if (!detalle) {
            return res.status(404).json({ error: 'Detalle no encontrado' });
        }

        // Actualiza el detalle del pedido
        detalle.cantidad = cantidad || detalle.cantidad;
        const detalleActualizado = await detalle.update();

        // Actualizar el total del pedido
        await Pedido.updateTotal(detalleActualizado.pedido_id);

        res.json({ message: 'Detalle de pedido actualizado y total del pedido recalculado', detalle: detalleActualizado });
    } catch (error) {
        console.error('Error al actualizar el detalle de pedido:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Eliminar un detalle de pedido por ID
exports.deleteDetalle = async (req, res) => {
    try {
        const { id } = req.params;

        const detalle = await DetallePedido.deleteById(id); // Eliminar detalle por ID
        if (!detalle) {
            return res.status(404).json({ error: 'Detalle no encontrado' });
        }

        res.json({ message: 'Detalle de pedido eliminado' });
    } catch (error) {
        console.error('Error al eliminar el detalle de pedido:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};