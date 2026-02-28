const CarritoCompras = require("../models/carritoModel");

const getCarrito = async (req, res) => {
    try {
        const usuario_id = req.params.usuario_id;

        if (!usuario_id) {
            return res.status(400).json({ error: "usuario_id es requerido" });
        }

        console.log("Usuario ID recibido en la API:", usuario_id); // ✅ Depuración

        const productos = await CarritoCompras.getByUser(usuario_id);
        res.json(productos);
    } catch (error) {
        console.error("Error en getCarrito:", error);
        res.status(500).json({ error: "Error al obtener el carrito de compras" });
    }
};

const addProducto = async (req, res) => {
    console.log("Datos recibidos en el backend:", req.body);
    const { usuario_id, producto_id, cantidad } = req.body;
    try {
        await CarritoCompras.add(usuario_id, producto_id, cantidad);
        res.json({ message: "Producto agregado al carrito de compras" });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar producto al carrito de compras" });
    }
};

const removeProducto = async (req, res) => {
    try {
        await CarritoCompras.remove(req.params.id);
        res.json({ message: "Producto eliminado del carrito de compras" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar el producto del carrito de compras" });
    }
};

module.exports = { getCarrito, addProducto, removeProducto };