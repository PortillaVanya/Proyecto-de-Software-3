import React, { useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "../context/UserContext";

const MisPedidos = () => {
  const { usuario } = useUser();
  const [pedidos, setPedidos] = useState([]);
  const [envios, setEnvios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargar = async () => {
      try {
        const health = await axios.get("http://localhost:4000/api/health");
        if (!health.data?.db) {
          setError("Servicio no disponible: la base de datos está desconectada");
          setLoading(false);
          return;
        }
        const [respPedidos, respEnvios] = await Promise.all([
          axios.get("http://localhost:4000/api/pedido"),
          axios.get("http://localhost:4000/api/envios"),
        ]);
        const misPedidos = respPedidos.data.filter(p => p.usuario_id === usuario?.id);
        setPedidos(misPedidos);
        const envioPorPedido = respEnvios.data.filter(e => misPedidos.some(p => p.id === e.pedido_id));
        setEnvios(envioPorPedido);
      } catch (err) {
        setError(err?.response?.data?.error || "Error al cargar pedidos/envíos");
      } finally {
        setLoading(false);
      }
    };
    if (usuario?.id) cargar();
  }, [usuario]);

  if (!usuario) return <div style={{ padding: "2rem" }}>Debes iniciar sesión para ver tus pedidos.</div>;
  if (loading) return <div style={{ padding: "2rem" }}>Cargando...</div>;
  if (error) return <div style={{ padding: "2rem", color: "red" }}>{error}</div>;

  return (
    <div style={{ maxWidth: 900, margin: "2rem auto", background: "#fff", borderRadius: 12, padding: "1.5rem", boxShadow: "0 8px 20px rgba(0,0,0,0.1)" }}>
      <h2>Mis Pedidos</h2>
      {pedidos.length === 0 ? (
        <p>No tienes pedidos.</p>
      ) : (
        pedidos.map(p => (
          <div key={p.id} style={{ border: "1px solid #eee", borderRadius: 10, padding: "1rem", marginBottom: "1rem" }}>
            <p><strong>ID:</strong> {p.id}</p>
            <p><strong>Estado:</strong> {p.estado}</p>
            <p><strong>Total:</strong> ${p.total}</p>
            <p><strong>Dirección:</strong> {p.direccion_envio}</p>
            <div style={{ marginTop: "0.5rem", background: "#f7f7f7", borderRadius: 8, padding: "0.8rem" }}>
              <strong>Envío</strong>
              {envios.filter(e => e.pedido_id === p.id).map(e => (
                <div key={e.id}>
                  <p><strong>Estado:</strong> {e.estado}</p>
                  <p><strong>Transportista:</strong> {e.transportista || "No asignado"}</p>
                </div>
              ))}
              {envios.filter(e => e.pedido_id === p.id).length === 0 && <p>Sin envío registrado.</p>}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MisPedidos;
