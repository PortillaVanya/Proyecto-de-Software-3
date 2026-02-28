import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/EditProfile.css";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
    const [nombre, setNombre] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [email, setEmail] = useState("");
    const [telefono, setTelefono] = useState("");
    const [errorNombre, setErrorNombre] = useState("");
    const [errorApellidos, setErrorApellidos] = useState("");
    const [errorTelefono, setErrorTelefono] = useState("");
    const navigate = useNavigate();

   useEffect(() => {
    const fetchUserData = async () => {
        try {
            const usuario = JSON.parse(localStorage.getItem("usuario"));
            const id = usuario?.id;
            if (!id) {
                console.error("No hay ID de usuario");
                return;
            }

            const res = await axios.get(`http://localhost:4000/api/usuarios/${id}`);
            const { nombre, apellidos, email, telefono } = res.data;

            setNombre(nombre);
            setApellidos(apellidos);
            setEmail(email);
            setTelefono(telefono);
        } catch (error) {
            console.error("Error al cargar datos:", error);
        }
    };
    fetchUserData();
}, []);

    const handleNombreChange = (e) => {
        const regex = /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/; // ✅ Solo letras y espacios
        if (regex.test(e.target.value) || e.target.value === "") {
            setNombre(e.target.value);
            setErrorNombre(""); // ✅ Limpia el error si es válido
        } else {
            setErrorNombre("Solo se permiten letras en el nombre.");
        }
    };

    const handleApellidosChange = (e) => {
        const regex = /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/; // ✅ Solo letras y espacios
        if (regex.test(e.target.value) || e.target.value === "") {
            setApellidos(e.target.value);
            setErrorApellidos(""); // ✅ Limpia el error si es válido
        } else {
            setErrorApellidos("Solo se permiten letras en los apellidos.");
        }
    };

    const handleTelefonoChange = (e) =>{
         const regex = /^[0-9]+$/; // ✅ Solo números
    if (regex.test(e.target.value) || e.target.value === "") {
        setTelefono(e.target.value);
        setErrorTelefono(""); // ✅ Limpia el error si es válido
    } else {
        setErrorTelefono("Solo se permiten números en el teléfono.");
    }

    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        const usuario = JSON.parse(localStorage.getItem("usuario"));
        const id = usuario?.id;

        try {
            await axios.put(`http://localhost:4000/api/usuarios/${id}`, {
                nombre,
                apellidos,
                email,
                telefono,
            });

            alert("Perfil actualizado con éxito");
            navigate("/dashboard");
        } catch (error) {
            alert("Error al actualizar perfil");
            console.error("Error:", error.response?.data || error.message);
        }
    };

    return (
        <div className="edit-profile-container">
            <h2>Editar Perfil</h2>
            <form onSubmit={handleUpdate}>
                <input type="text" value={nombre} onChange={handleNombreChange} placeholder="Nombre" required />
                {errorNombre && <p className="error">{errorNombre}</p>} {/* ✅ Muestra error si se ingresan números */}

                <input type="text" value={apellidos} onChange={handleApellidosChange} placeholder="Apellidos" required />
                {errorApellidos && <p className="error">{errorApellidos}</p>} {/* ✅ Muestra error si se ingresan números */}

                <input type="tel" value={telefono} onChange={handleTelefonoChange} placeholder="Teléfono" required></input>
                {errorTelefono && <p className="error">{errorTelefono}</p>}

                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo" required />

                <button type="submit">Guardar Cambios</button>
            </form>
        </div>
    );
};

export default EditProfile;