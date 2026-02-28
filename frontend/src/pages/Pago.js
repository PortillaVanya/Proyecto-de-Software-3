import React, { useState } from "react";
import "../styles/Pago.css"; // ✅ Importa los estilos personalizados
import { useNavigate } from "react-router-dom";

const Pago = ({ carrito }) => {
    const navigate = useNavigate(); // ✅ Para redirigir después del pago

    const [datosEnvio, setDatosEnvio] = useState({
        nombre: "",
        direccion: "",
        ciudad: "",
        codigoPostal: "",
    });

    const [metodoPago, setMetodoPago] = useState("tarjeta"); // ✅ Estado para el método de pago

    // ✅ Manejar cambios en los campos del formulario
    const manejarCambio = (e) => {
        setDatosEnvio({ ...datosEnvio, [e.target.name]: e.target.value });
    };

    // ✅ Simular el proceso de pago
    const confirmarPago = () => {
        alert("Pago realizado con éxito 🎉");
        navigate("/"); // ✅ Redirige a la página principal después del pago
    };

    // ✅ Calcular el total del carrito
    const total = carrito.reduce((acc, producto) => acc + producto.precio * producto.cantidad, 0);

    return (
        <div className="pago-container">
            <h2>💳 Finalizar Compra</h2>

            {/* ✅ Formulario de datos de envío */}
            <div className="formulario-envio">
                <h3>📦 Datos de Envío</h3>
                <input type="text" name="nombre" placeholder="Nombre completo" onChange={manejarCambio} required />
                <input type="text" name="direccion" placeholder="Dirección" onChange={manejarCambio} required />
                <input type="text" name="ciudad" placeholder="Ciudad" onChange={manejarCambio} required />
                <input type="text" name="codigoPostal" placeholder="Código Postal" onChange={manejarCambio} required />
            </div>

            {/* ✅ Selección de método de pago */}
            <div className="metodo-pago">
                <h3>💰 Método de Pago</h3>
                <select onChange={(e) => setMetodoPago(e.target.value)}>
                    <option value="tarjeta">Tarjeta de Crédito</option>
                    <option value="paypal">PayPal</option>
                    <option value="transferencia">Transferencia Bancaria</option>
                </select>
            </div>

            {/* ✅ Resumen del pedido */}
            <div className="resumen-pedido">
                <h3>🛒 Resumen del Pedido</h3>
                {carrito.map((producto) => (
                    <div key={producto.id} className="producto-resumen">
                        <img src={producto.imagen} alt={producto.nombre} />
                        <p>{producto.nombre} x {producto.cantidad}</p>
                        <p>${producto.precio * producto.cantidad}</p>
                    </div>
                ))}
                <h3>Total: ${total}</h3>
            </div>

            {/* ✅ Botón para confirmar pago */}
            <button className="confirmar-pago" onClick={confirmarPago}>✅ Confirmar Pago</button>
        </div>
    );
};

export default Pago;