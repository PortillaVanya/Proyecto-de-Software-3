import React, { useState } from "react";
import "../styles/FinalizarCompra.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useUser } from "../context/UserContext";

const FinalizarCompra = ({ carrito }) => {
  const navigate = useNavigate();
  const { usuario } = useUser();

  const [datosEnvio, setDatosEnvio] = useState({
    nombre: "",
    direccion: "",
    ciudad: "",
    codigoPostal: "",
  });

  const [metodoPago, setMetodoPago] = useState("tarjeta");
  const [loading, setLoading] = useState(false);

  const manejarCambio = (e) => {
    setDatosEnvio({ ...datosEnvio, [e.target.name]: e.target.value });
  };

  const confirmarCompra = async () => {
    if (!usuario || !usuario.id) {
      alert("Debes iniciar sesión para completar la compra");
      return;
    }
    if (!datosEnvio.direccion) {
      alert("Por favor, completa la dirección de envío");
      return;
    }

    setLoading(true);

    try {
      // 1. Crear el pedido en el backend
      const response = await axios.post("http://localhost:4000/api/pedido", {
        usuario_id: usuario.id,
        direccion_envio: `${datosEnvio.direccion}, ${datosEnvio.ciudad}, ${datosEnvio.codigoPostal}`,
      });

      const pedidoId = response.data.id;

      // 2. Actualizar el pedido (por ejemplo cambiar estado a 'confirmado')
      await axios.put(`http://localhost:4000/api/pedido/${pedidoId}`, {
        estado: "confirmado",
      });

      alert("Compra realizada con éxito 🎉");
      navigate("/"); // Redirigir al inicio o a otra página
    } catch (error) {
      console.error("Error al finalizar la compra:", error);
      alert("Ocurrió un error al procesar tu compra");
    } finally {
      setLoading(false);
    }
  };

  const total = carrito.reduce(
    (acc, producto) => acc + producto.precio * producto.cantidad,
    0
  );

  return (
    <div className="finalizar-compra-container">
      <h2>🛍️ Finalizar Compra</h2>

      <div className="resumen-pedido">
        <h3> Resumen del Pedido</h3>
        {carrito.map((producto) => (
          <div key={producto.id} className="producto-resumen">
            <img src={producto.imagen} alt={producto.nombre} />
            <p>
              {producto.nombre} x {producto.cantidad}
            </p>
            <p>${producto.precio * producto.cantidad}</p>
          </div>
        ))}
        <h3>Total: ${total}</h3>
      </div>

      <div className="formulario-envio">
        <h3> Datos de Envío</h3>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre completo"
          onChange={manejarCambio}
          required
        />
        <input
          type="text"
          name="direccion"
          placeholder="Dirección"
          onChange={manejarCambio}
          required
        />
        <input
          type="text"
          name="ciudad"
          placeholder="Ciudad"
          onChange={manejarCambio}
          required
        />
        <input
          type="text"
          name="codigoPostal"
          placeholder="Código Postal"
          onChange={manejarCambio}
          required
        />
      </div>

      <div className="metodo-pago">
        <h3>Método de Pago</h3>
        <select onChange={(e) => setMetodoPago(e.target.value)}>
          <option value="tarjeta">Tarjeta de Crédito</option>
          <option value="paypal">PayPal</option>
          <option value="transferencia">Transferencia Bancaria</option>
        </select>
      </div>

      <button
        className="confirmar-compra"
        onClick={confirmarCompra}
        disabled={loading}
      >
        {loading ? "Procesando..." : "Confirmar Compra"}
      </button>
    </div>
  );
};

export default FinalizarCompra;
