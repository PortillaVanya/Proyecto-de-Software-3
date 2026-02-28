const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController'); // Importar el controlador adaptado

// Rutas de usuarios
router.get('/usuarios', userController.getAllUsers); // Obtener todos los usuarios
router.get('/usuarios/:id', userController.getUserById); // Obtener usuario por ID
router.post('/usuarios', userController.createUser); // Crear un nuevo usuario
router.put('/usuarios/:id', userController.updateUser); // Actualizar usuario por ID
router.delete('/usuarios/:id', userController.deleteUser); // Eliminar usuario por ID

module.exports = router;