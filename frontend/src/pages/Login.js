import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import "../styles/Login.css";


const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { login } = useUser();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const health = await axios.get("http://localhost:4000/api/health");
            if (!health.data?.db) {
                alert("Servicio no disponible: la base de datos está desconectada");
                return;
            }
            const response = await axios.post("http://localhost:4000/api/login", { email, password });
            login(response.data.user);  // actualiza contexto y localStorage
            navigate("/dashboard");
        } catch (error) {
            const msg = error?.response?.data?.error || "Error desconocido";
            alert("Error al iniciar sesión: " + msg);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Iniciar Sesión</h2>
                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Ingresar</button>
                </form>
                <p>¿No tienes cuenta? <a href="/register">Regístrate aquí</a></p>
            </div>
        </div>
    );
};

export default Login;
