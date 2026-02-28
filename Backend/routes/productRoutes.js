const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Rutas para el CRUD de productos
router.get('/', productController.getAllProducts); // Obtener todos los productos
router.get('/:id', productController.getProductById); // Obtener producto por ID
router.post('/', productController.createProduct); // Crear producto
router.put('/:id', productController.updateProduct); // Actualizar producto por ID
router.delete('/:id', productController.deleteProduct); // Eliminar producto por ID

module.exports = router;