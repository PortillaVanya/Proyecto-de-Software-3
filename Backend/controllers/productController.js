const Product = require('../models/Product');

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.getAll(); // Usamos el método estático del modelo
        res.json(products); // Retornamos los productos como respuesta
    } catch (error) {
        if (error && (error.code === 'ECONNREFUSED' || error.fatal)) {
            return res.status(503).json({ error: 'Base de datos no disponible' });
        }
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.getById(id); // Obtenemos el producto por ID
        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.json(product);
    } catch (error) {
        console.error('Error en la consulta:', error);
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const { nombre, descripcion, precio, stock, categoria_id, imagen_url } = req.body;
            console.log("Datos recibidos:", req.body);

        if (!nombre || !descripcion || !precio || !stock || !categoria_id || !imagen_url) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }
        console.log("Imagen URL recibida:", imagen_url);

        const newProduct = new Product(null, nombre, descripcion, precio, stock, categoria_id, null, imagen_url); // Creamos una instancia del modelo
        const savedProduct = await newProduct.save(); // Guardamos el producto en la base de datos
        res.status(201).json({ message: 'Producto creado', id: savedProduct.id });
    } catch (error) {
        console.error('Error al crear el producto:', error);
        res.status(500).json({ error: 'Error al crear el producto' });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion, precio, stock, categoria_id, imagen_url } = req.body;

        const product = await Product.getById(id); // Verificamos si existe el producto
        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        // Actualizamos los campos solo si se envían en el cuerpo de la solicitud
        product.nombre = nombre || product.nombre;
        product.descripcion = descripcion || product.descripcion;
        product.precio = precio || product.precio;
        product.stock = stock || product.stock;
        product.categoria_id = categoria_id || product.categoria_id;
        product.imagen_url = imagen_url|| product.imagen_url;

        const updatedProduct = await product.update(); // Actualizamos el producto
        res.json({ message: 'Producto actualizado correctamente', product: updatedProduct });
    } catch (error) {
        console.error('Error al actualizar el producto:', error);
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.getById(id); // Verificamos si existe el producto
        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        await Product.deleteById(id); // Eliminamos el producto por ID
        res.json({ message: 'Producto eliminado' });
    } catch (error) {
        console.error('Error al eliminar el producto:', error);
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
};
