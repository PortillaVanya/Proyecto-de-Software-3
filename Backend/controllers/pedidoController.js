const Pedido = require('../models/pedidoModel');

// Obtener todos los pedidos
exports.getAllPedidos = async (req, res) => {
    try {
        const pedidos = await Pedido.getAll();
        res.json(pedidos);
    } catch (error) {
        console.error('Error al obtener los pedidos:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Obtener un pedido por ID
exports.getPedidoById = async (req, res) => {
    try {
        const { id } = req.params;
        const pedido = await Pedido.getById(id);
        if (!pedido) {
            return res.status(404).json({ error: 'Pedido no encontrado' });
        }
        res.json(pedido);
    } catch (error) {
        console.error('Error al obtener el pedido:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Crear un nuevo pedido
exports.createPedido = async (req, res) => {
    try {
        const { usuario_id, direccion_envio } = req.body;
        if (!usuario_id || !direccion_envio) {
            return res.status(400).json({ error: 'Usuario ID y dirección de envío son obligatorios' });
        }

        const nuevoPedido = new Pedido(null, usuario_id, new Date(), 0, direccion_envio, 'pendiente');
        const pedidoGuardado = await nuevoPedido.save();
        res.status(201).json({ message: 'Pedido creado', id: pedidoGuardado.id });
    } catch (error) {
        console.error('Error al crear el pedido:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Actualizar estado y total de un pedido por ID
exports.updatePedido = async (req, res) => {
    try {
        const { id } = req.params;
        const { estado } = req.body;

        const pedido = await Pedido.getById(id);
        if (!pedido) {
            return res.status(404).json({ error: 'Pedido no encontrado' });
        }

        // Calcular el total antes de actualizar
        pedido.total = await Pedido.calculateTotal(id);
        pedido.estado = estado || pedido.estado;

        const pedidoActualizado = await pedido.update();
        res.json({ message: 'Pedido actualizado correctamente', pedido: pedidoActualizado });
    } catch (error) {
        console.error('Error al actualizar el pedido:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Eliminar un pedido por ID
exports.deletePedido = async (req, res) => {
    try {
        const { id } = req.params;
        const pedido = await Pedido.getById(id);
        if (!pedido) {
            return res.status(404).json({ error: 'Pedido no encontrado' });
        }

        await Pedido.deleteById(id);
        res.json({ message: 'Pedido eliminado' });
    } catch (error) {
        console.error('Error al eliminar el pedido:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};