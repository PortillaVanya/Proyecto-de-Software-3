const Category = require('../models/categoriasModel'); // Importa el modelo actualizado

exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.getAll(); // Llamada al método estático
        res.json(categories); // Retorna todas las categorías
    } catch (error) {
        console.error('Error al obtener las categorías:', error);
        res.status(500).json({ error: 'Error al obtener las categorías' });
    }
};

exports.getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.getById(id); // Llamada al método estático por ID
        if (!category) {
            return res.status(404).json({ message: 'Categoría no encontrada' });
        }
        res.json(category);
    } catch (error) {
        console.error('Error al obtener la categoría:', error);
        res.status(500).json({ error: 'Error al obtener la categoría' });
    }
};

exports.createCategory = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        if (!nombre) {
            return res.status(400).json({ message: 'El nombre es obligatorio' });
        }

        const newCategory = new Category(null, nombre, descripcion || ''); // Crear instancia
        const savedCategory = await newCategory.save(); // Guardar la categoría en la base de datos
        res.status(201).json({ message: 'Categoría creada', id: savedCategory.id });
    } catch (error) {
        console.error('Error al crear la categoría:', error);
        res.status(500).json({ error: 'Error al crear la categoría' });
    }
};

exports.updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;
        if (!nombre) {
            return res.status(400).json({ message: 'El nombre es obligatorio' });
        }

        const category = await Category.getById(id); // Verificar si existe la categoría
        if (!category) {
            return res.status(404).json({ message: 'Categoría no encontrada' });
        }

        // Actualizar los campos de la categoría
        category.nombre = nombre;
        category.descripcion = descripcion || category.descripcion;
        const updatedCategory = await category.update(); // Guardar los cambios
        res.json({ message: 'Categoría actualizada', category: updatedCategory });
    } catch (error) {
        console.error('Error al actualizar la categoría:', error);
        res.status(500).json({ error: 'Error al actualizar la categoría' });
    }
};

exports.deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.getById(id); // Verificar si existe la categoría
        if (!category) {
            return res.status(404).json({ message: 'Categoría no encontrada' });
        }

        await Category.deleteById(id); // Eliminar la categoría
        res.json({ message: 'Categoría eliminada' });
    } catch (error) {
        console.error('Error al eliminar la categoría:', error);
        res.status(500).json({ error: 'Error al eliminar la categoría' });
    }
};