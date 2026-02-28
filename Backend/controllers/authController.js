const bcrypt = require('bcrypt'); // Para comparación de contraseñas hasheadas
const User = require('../models/userModel'); // Importar el modelo de usuarios


exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Buscar el usuario por email
        const user = await User.getByEmail(email);
        if (!user) {
            return res.status(404).json({ error: 'Usuario no encontrado.' });
        }
        // Comparar la contraseña ingresada con el hash almacenado
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Contraseña incorrecta.' });
        }

        res.json({
    token: 'fake-jwt-token', // Puedes reemplazarlo con un JWT real si tienes
    user
});

    } catch (error) {
        if (error && (error.code === 'ECONNREFUSED' || error.fatal)) {
            return res.status(503).json({ error: 'Base de datos no disponible' });
        }
        res.status(500).json({ error: 'Error en el servidor' });
    }
};
