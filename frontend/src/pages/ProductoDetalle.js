import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../styles/ProductoDetalle.css";
import axios from "axios";
import { useUser } from "../context/UserContext"; 
import { useCarrito } from "../context/CarritoContext"; // ✅


const ProductoDetalle = () => {
    const { id } = useParams();
    const [producto, setProducto] = useState(null);
    const [cantidad, setCantidad] = useState(1);
    const { usuario } = useUser(); // ✅ ACCESO AL USUARIO
    const { setCarrito } = useCarrito(); // ✅ necesitas esto para actualizar el contexto

    useEffect(() => {
        const fetchProducto = async () => {
            try {
                const response = await axios.get(`http://localhost:4000/api/productos/${id}`);
                setProducto(response.data);
            } catch (error) {
                console.error("Error al obtener el producto:", error);
            }
        };
        fetchProducto();
    }, [id]);

    const agregarAlCarrito = async () => {
        if (!producto || !usuario) return;

        const datos = {
            usuario_id: usuario.id, // Cambia esto si usas otro nombre de campo
            producto_id: producto.id,
            cantidad: cantidad,
        };

        try {
            const response = await axios.post("http://localhost:4000/api/carrito", datos);
            console.log("Respuesta del servidor:", response.data);

             const updatedCarrito = await axios.get(`http://localhost:4000/api/carrito/${usuario.id}`);
        setCarrito(updatedCarrito.data);
        } catch (error) {
            console.error("Error al agregar producto al carrito:", error);
        }
    };

    if (!producto) {
        return <h2>Producto no encontrado</h2>;
    }

    return (
        <div className="producto-detalle-container">
            <img src={producto.imagen_url} alt={producto.nombre} className="producto-imagen" />
            <div className="producto-info">
                <h2>{producto.nombre}</h2>
                <p className="producto-precio">${producto.precio}</p>
                <p className="producto-descripcion">{producto.descripcion}</p>

                <div className="cantidad-selector">
                    <button onClick={() => setCantidad(Math.max(1, cantidad - 1))}>➖</button>
                    <span>{cantidad}</span>
                    <button onClick={() => setCantidad(cantidad + 1)}>➕</button>
                </div>

                <button className="agregar-carrito" onClick={agregarAlCarrito}>
                    🛒 Agregar al carrito
                </button>
            </div>
        </div>
    );
};

export default ProductoDetalle;
