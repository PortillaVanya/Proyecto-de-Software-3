const express = require('express');
const router = express.Router();
const transportistaController = require('../controllers/transportistaController'); // Importar el controlador

// Rutas de transportistas
router.get('/transportistas', transportistaController.getAllTransportistas); // Obtener todos los transportistas
router.get('/transportistas/:id', transportistaController.getTransportistaById); // Obtener transportista por ID
router.post('/transportistas', transportistaController.createTransportista); // Crear un nuevo transportista
router.put('/transportistas/:id', transportistaController.updateTransportista); // Actualizar transportista por ID
router.delete('/transportistas/:id', transportistaController.deleteTransportista); // Eliminar transportista por ID

module.exports = router;