import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Register.css"; // ✅ Importa los estilos personalizados

const Register = () => {
    const [nombre, setNombre] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [email, setEmail] = useState("");
    const [telefono, setTelefono] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const health = await axios.get("http://localhost:4000/api/health");
            if (!health.data?.db) {
                alert("Servicio no disponible: la base de datos está desconectada");
                return;
            }
            await axios.post("http://localhost:4000/api/usuarios", {
                nombre,
                apellidos,
                email,
                telefono,
                password,
            });

            alert("Registro exitoso. Ahora puedes iniciar sesión.");
            navigate("/login");
        } catch (error) {
            const msg = error?.response?.data?.error || "Error en el servidor";
            alert("Error al registrarse: " + msg);
        }
    };

  return (
    <div className="register-container">
        <div className="register-card">
            <h2>Registro</h2>
            <form onSubmit={handleRegister}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => {
                        const soloLetras = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
                        setNombre(soloLetras);
                    }}
                    required
                />
                <input
                    type="text"
                    placeholder="Apellidos"
                    value={apellidos}
                    onChange={(e) => {
                        const soloLetras = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
                        setApellidos(soloLetras);
                    }}
                    required
                />
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="tel"
                    placeholder="Teléfono"
                    value={telefono}
                    onChange={(e) => {
                        const soloNumeros = e.target.value.replace(/\D/g, "");
                        setTelefono(soloNumeros);
                    }}
                    maxLength={10}
                    required
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Registrarse</button>
            </form>
            <p>¿Ya tienes cuenta? <a href="/login">Inicia sesión aquí</a></p>
        </div>
    </div>
);
}

export default Register;
