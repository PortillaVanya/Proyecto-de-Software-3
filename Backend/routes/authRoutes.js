const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController'); // Importar el controlador de autenticación

// Ruta para el inicio de sesión
router.post('/login', authController.loginUser);

module.exports = router;