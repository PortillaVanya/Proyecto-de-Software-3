import React, { useState, useEffect } from "react";
import "../styles/Carrito.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useUser } from "../context/UserContext";
import { useCarrito } from "../context/CarritoContext";

const Carrito = () => {
    const navigate = useNavigate();
    const [carritoLocal, setCarritoLocal] = useState([]);
    const { usuario } = useUser();
    const { setCarrito } = useCarrito(); // ✅ setCarrito global

    useEffect(() => {
        if (usuario && usuario.id) {
            const fetchCarrito = async () => {
                try {
                    const response = await axios.get(`http://localhost:4000/api/carrito/${usuario.id}`);
                    setCarritoLocal(response.data); // local para este componente
                    setCarrito(response.data);      // global para el navbar
                } catch (error) {
                    console.error("Error al obtener el carrito:", error);
                }
            };
            fetchCarrito();
        }
    }, [usuario, setCarrito]);

    const eliminarProducto = async (id) => {
        try {
            await axios.delete(`http://localhost:4000/api/carrito/${id}`);
            
            const response = await axios.get(`http://localhost:4000/api/carrito/${usuario.id}`);
            setCarritoLocal(response.data); // actualiza el estado local
            setCarrito(response.data);      // actualiza el contexto global
        } catch (error) {
            console.error("Error al eliminar producto:", error);
        }
    };

    const total = carritoLocal.reduce((acc, producto) => acc + producto.precio * producto.cantidad, 0);

    return (
        <div className="carrito-container">
            <h2>🛒 Carrito de Compras</h2>

            {carritoLocal.length === 0 ? (
                <p>Tu carrito está vacío.</p>
            ) : (
                <div className="productos-carrito">
                    {carritoLocal.map((producto) => (
                        <div key={producto.id} className="producto-carrito">
                            <img src={producto.imagen_url} alt={producto.nombre} />
                            <div className="info">
                                <h4>{producto.nombre}</h4>
                                <p>${producto.precio} x {producto.cantidad}</p>
                                <button onClick={() => eliminarProducto(producto.id)}>Eliminar</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <h3>Total: ${total}</h3>

            {carritoLocal.length > 0 && (
                <button className="finalizar-compra" onClick={() => navigate("/finalizar-compra")}>
                    Finalizar Compra
                </button>
            )}
        </div>
    );
};

export default Carrito;
