const express = require('express');
const router = express.Router();
const roleController = require('../controllers/roleController'); // Importar el controlador adaptado

// Rutas para roles
router.get('/', roleController.getAllRoles); // Obtener todos los roles
router.get('/:id', roleController.getRoleById); // Obtener un rol por ID
router.post('/', roleController.createRole); // Crear un nuevo rol
router.put('/:id', roleController.updateRole); // Actualizar un rol por ID
router.delete('/:id', roleController.deleteRole); // Eliminar un rol por ID

module.exports = router;