import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { useUser } from "./UserContext";

const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
    const { usuario } = useUser();
    const [carrito, setCarrito] = useState([]);

    useEffect(() => {
        const fetchCarrito = async () => {
            if (usuario?.id) {
                try {
                    const response = await axios.get(`http://localhost:4000/api/carrito/${usuario.id}`);
                    setCarrito(response.data);
                } catch (error) {
                    console.error("Error al obtener el carrito:", error);
                }
            }
        };
        fetchCarrito();
    }, [usuario]);

    return (
        <CarritoContext.Provider value={{ carrito, setCarrito }}>
            {children}
        </CarritoContext.Provider>
    );
};

export const useCarrito = () => useContext(CarritoContext);
