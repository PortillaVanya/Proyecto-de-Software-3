const Role = require('../models/roleModel'); // Importa el modelo actualizado

exports.getAllRoles = async (req, res) => {
    try {
        const roles = await Role.getAll(); // Llamada al método estático
        res.json(roles); // Retorna todos los roles
    } catch (error) {
        console.error('Error al obtener los roles:', error);
        res.status(500).json({ error: 'Error al obtener los roles' });
    }
};

exports.getRoleById = async (req, res) => {
    try {
        const { id } = req.params;
        const role = await Role.getById(id); // Llamada al método estático por ID
        if (!role) {
            return res.status(404).json({ error: 'Rol no encontrado' });
        }
        res.json(role);
    } catch (error) {
        console.error('Error al obtener el rol:', error);
        res.status(500).json({ error: 'Error al obtener el rol' });
    }
};

exports.createRole = async (req, res) => {
    try {
        const { nombre } = req.body;
        if (!nombre) {
            return res.status(400).json({ error: 'El nombre del rol es obligatorio' });
        }

        const newRole = new Role(null, nombre); // Crear instancia
        const savedRole = await newRole.save(); // Guardar el rol en la base de datos
        res.status(201).json({ message: 'Rol creado', id: savedRole.id });
    } catch (error) {
        console.error('Error al crear el rol:', error);
        res.status(500).json({ error: 'Error al crear el rol' });
    }
};

exports.updateRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre } = req.body;
        if (!nombre) {
            return res.status(400).json({ error: 'El nombre del rol es obligatorio' });
        }

        const role = await Role.getById(id); // Verificar si existe el rol
        if (!role) {
            return res.status(404).json({ error: 'Rol no encontrado' });
        }

        // Actualizar el campo `nombre` del rol
        role.nombre = nombre;
        const updatedRole = await role.update(); // Guardar los cambios
        res.json({ message: 'Rol actualizado', role: updatedRole });
    } catch (error) {
        console.error('Error al actualizar el rol:', error);
        res.status(500).json({ error: 'Error al actualizar el rol' });
    }
};

exports.deleteRole = async (req, res) => {
    try {
        const { id } = req.params;
        const role = await Role.getById(id); // Verificar si existe el rol
        if (!role) {
            return res.status(404).json({ error: 'Rol no encontrado' });
        }

        await Role.deleteById(id); // Eliminar el rol
        res.json({ message: 'Rol eliminado' });
    } catch (error) {
        console.error('Error al eliminar el rol:', error);
        res.status(500).json({ error: 'Error al eliminar el rol' });
    }
};