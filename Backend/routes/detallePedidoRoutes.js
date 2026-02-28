const express = require('express');
const router = express.Router();
const detallePedidoController = require('../controllers/detallePedidoController'); // Importar el controlador

// Rutas de detalle_pedido
router.get('/detalles', detallePedidoController.getAllDetalles); // Obtener todos los detalles
router.get('/detalles/:pedido_id', detallePedidoController.getDetallesByPedidoId); // Obtener detalles por ID de pedido
router.post('/detalles', detallePedidoController.createDetalle); // Crear un nuevo detalle
router.put('/detalles/:id', detallePedidoController.updateDetalle); // Actualizar detalle por ID
router.delete('/detalles/:id', detallePedidoController.deleteDetalle); // Eliminar detalle por ID

module.exports = router;