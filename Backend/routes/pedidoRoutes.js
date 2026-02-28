const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController'); // Importar el controlador

// Rutas de pedidos
router.get('/pedido', pedidoController.getAllPedidos); // Obtener todos los pedidos
router.get('/pedido/:id', pedidoController.getPedidoById); // Obtener pedido por ID
router.post('/pedido', pedidoController.createPedido); // Crear un nuevo pedido
router.put('/pedido/:id', pedidoController.updatePedido); // Actualizar estado y total del pedido
router.delete('/pedido/:id', pedidoController.deletePedido); // Eliminar pedido por ID

module.exports = router;