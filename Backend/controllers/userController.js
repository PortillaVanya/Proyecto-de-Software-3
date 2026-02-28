const User = require('../models/userModel'); // Importar el modelo adaptado

// Obtener todos los usuarios
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.getAll(); // Usar el método estático
        res.json(users); // Devuelve todos los usuarios
    } catch (error) {
        console.error('Error al obtener los usuarios:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Obtener un usuario por ID
exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.getById(id); // Buscar usuario por ID
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        res.json(user); // Devuelve la información del usuario
    } catch (error) {
        console.error('Error al obtener el usuario por ID:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Crear un nuevo usuario
exports.createUser = async (req, res) => {
    try {
        const { nombre, apellidos, email, telefono, password, rol_id } = req.body;

        // Validación de contraseñas
        const passwordRegex = /^(?=.*\d)(?=.*[A-Z])(?=.*\W).{8,}$/; // Contraseña fuerte
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                error: 'La contraseña debe tener al menos 8 caracteres, un número, una mayúscula y un carácter especial.',
            });
        }

        // Verificar unicidad de email y teléfono
        const isUnique = await User.isUnique(email, telefono);
        if (!isUnique) {
            return res.status(400).json({ error: 'El correo electrónico o el número de teléfono ya están registrados.' });
        }

        // Crear y guardar el nuevo usuario
        const newUser = new User(null, nombre, apellidos, email, telefono, password, rol_id || 2); // Rol por defecto: 2
        const savedUser = await newUser.save();
        res.status(201).json({ message: 'Usuario creado exitosamente', id: savedUser.id });
    } catch (error) {
        if (error && (error.code === 'ECONNREFUSED' || error.fatal)) {
            return res.status(503).json({ error: 'Base de datos no disponible' });
        }
        res.status(500).json({ error: 'Error en el servidor' });
    }
};


// Actualizar un usuario por ID
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, apellidos, email, telefono, rol_id } = req.body;

        const user = await User.getById(id); // Verificar si el usuario existe
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        // Actualizar los campos del usuario solo si se proporcionan
        user.nombre = nombre || user.nombre;
        user.apellidos = apellidos || user.apellidos;
        user.email = email || user.email;
        user.telefono = telefono || user.telefono;
        user.rol_id = rol_id || user.rol_id;

        const updatedUser = await user.update(); // Guardar los cambios
        res.json({ message: 'Usuario actualizado correctamente', user: updatedUser });
    } catch (error) {
        console.error('Error al actualizar el usuario:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Eliminar un usuario por ID
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.getById(id); // Verificar si el usuario existe
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        await User.deleteById(id); // Eliminar el usuario
        res.json({ message: 'Usuario eliminado' });
    } catch (error) {
        console.error('Error al eliminar el usuario:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};
