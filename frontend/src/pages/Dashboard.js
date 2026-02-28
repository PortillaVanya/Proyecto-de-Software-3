import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import "../styles/Dashboard.css"; // Puedes agregar más estilos personalizados aquí

const Dashboard = () => {
    const navigate = useNavigate();
    const { usuario, logout } = useUser();

    useEffect(() => {
        if (!usuario) {
            navigate("/login");
        }
    }, [usuario]);

    return (
        <div className="dashboard-container">
            <div className="dashboard-card shadow-lg">
                <h2 className="dashboard-title"> ¡Hola! 👋 <br/>{usuario?.nombre} {usuario?.apellidos}</h2>

                {usuario && (
                    <div className="dashboard-info">
                        <div className="info-item">
                            <span>Correo:</span>
                            <p>{usuario.email}</p>
                        </div>
                        <div className="info-item">
                            <span> Teléfono:</span>
                            <p>{usuario.telefono || "No disponible"}</p>
                        </div>
                        <div className="info-item">
                            <span> ID de Usuario:</span>
                            <p>{usuario.id}</p>
                            <button  className="edit-profile-btn" onClick={() => navigate("/editar-perfil")}>
                                Editar Perfil
                            </button>
                            <button  className="edit-profile-btn" onClick={() => navigate("/mis-pedidos")} style={{ marginLeft: 8 }}>
                                Mis pedidos
                            </button>
                        </div>
                    </div>
                )}

                <button
                    className="logout-button"
                    onClick={() => {
                        logout();
                        navigate("/login");
                    }}
                >
                    Cerrar sesión
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
