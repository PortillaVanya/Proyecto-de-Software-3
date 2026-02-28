const express = require('express');
const router = express.Router();
const pagoController = require('../controllers/pagoController');

// Rutas CRUD para pagos
router.post('/', pagoController.crearPago); // Crear un nuevo pago
router.get('/', pagoController.getAllPagos); // Obtener todos los pagos
router.get('/:pedido_id', pagoController.obtenerPagoPorPedido); // Obtener pagos por pedido
router.put('/:id', pagoController.actualizarEstadoPago); // Actualizar estado de un pago

module.exports = router;