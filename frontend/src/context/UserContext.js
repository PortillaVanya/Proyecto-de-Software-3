import React, { createContext, useState, useContext, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(() => {
        // Carga inicial del usuario desde localStorage, si existe
        const savedUser = localStorage.getItem("usuario");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (userData) => {
        setUsuario(userData);
        localStorage.setItem("usuario", JSON.stringify(userData));
    };

    const logout = () => {
        setUsuario(null);
        localStorage.removeItem("usuario");
    };

    return (
        <UserContext.Provider value={{ usuario, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
