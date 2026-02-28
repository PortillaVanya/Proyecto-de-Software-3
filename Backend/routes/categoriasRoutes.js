const express = require('express');
const router = express.Router();
const categoriasController = require('../controllers/categoriasController'); // Importar el controlador adaptado

// Rutas para categorías con nombres más descriptivos
router.get('/', categoriasController.getAllCategories); // Obtener todas las categorías
router.get('/:id', categoriasController.getCategoryById); // Obtener una categoría por ID
router.post('/', categoriasController.createCategory); // Crear una nueva categoría
router.put('/:id', categoriasController.updateCategory); // Actualizar una categoría por ID
router.delete('/:id', categoriasController.deleteCategory); // Eliminar una categoría por ID

module.exports = router;