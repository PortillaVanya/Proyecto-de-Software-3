const Transportista = require('../models/transportistaModel'); // Importar el modelo

// Obtener todos los transportistas
exports.getAllTransportistas = async (req, res) => {
    try {
        const transportistas = await Transportista.getAll(); // Obtener todos los transportistas
        res.json(transportistas);
    } catch (error) {
        console.error('Error al obtener los transportistas:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Obtener un transportista por ID
exports.getTransportistaById = async (req, res) => {
    try {
        const { id } = req.params;
        const transportista = await Transportista.getById(id); // Obtener transportista por ID
        if (!transportista) {
            return res.status(404).json({ error: 'Transportista no encontrado' });
        }
        res.json(transportista);
    } catch (error) {
        console.error('Error al obtener el transportista:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Crear un nuevo transportista
exports.createTransportista = async (req, res) => {
    try {
        const { nombre } = req.body;

        if (!nombre) {
            return res.status(400).json({ error: 'El nombre del transportista es obligatorio' });
        }

        const nuevoTransportista = new Transportista(null, nombre);
        const transportistaGuardado = await nuevoTransportista.save(); // Guardar el nuevo transportista
        res.status(201).json({ message: 'Transportista creado', id: transportistaGuardado.id });
    } catch (error) {
        console.error('Error al crear el transportista:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Actualizar un transportista por ID
exports.updateTransportista = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre } = req.body;

        const transportista = await Transportista.getById(id); // Verificar si el transportista existe
        if (!transportista) {
            return res.status(404).json({ error: 'Transportista no encontrado' });
        }

        // Actualizar el nombre del transportista
        transportista.nombre = nombre || transportista.nombre;

        const transportistaActualizado = await transportista.update(); // Guardar los cambios
        res.json({ message: 'Transportista actualizado correctamente', transportista: transportistaActualizado });
    } catch (error) {
        console.error('Error al actualizar el transportista:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};

// Eliminar un transportista por ID
exports.deleteTransportista = async (req, res) => {
    try {
        const { id } = req.params;

        const transportista = await Transportista.getById(id); // Verificar si el transportista existe
        if (!transportista) {
            return res.status(404).json({ error: 'Transportista no encontrado' });
        }

        await Transportista.deleteById(id); // Eliminar el transportista
        res.json({ message: 'Transportista eliminado' });
    } catch (error) {
        console.error('Error al eliminar el transportista:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
};