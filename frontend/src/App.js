import { Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Carrito from "./pages/Carrito";
import ProductoDetalle from "./pages/ProductoDetalle";
import FinalizarCompra from "./pages/FinalizarCompra";
import { UserProvider } from "./context/UserContext"; 
import { CarritoProvider } from "./context/CarritoContext";
import EditProfile from './pages/EditProfile';
import MisPedidos from "./pages/MisPedidos";

function App() {
    const location = useLocation();
    const [carrito, setCarrito] = useState([]);

    const agregarAlCarrito = (producto, cantidad) => {
        const nuevoProducto = { ...producto, cantidad };
        setCarrito([...carrito, nuevoProducto]);
    };

    return (
        <UserProvider> {/* ✅ ENVUELVE TODO DENTRO DEL CONTEXTO */}
            <CarritoProvider>
            {location.pathname !== "/login" && location.pathname !== "/register" && <Navbar />}

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/" element={<Home />} />
                <Route path="/carrito" element={<Carrito carrito={carrito} />} />
                <Route path="/finalizar-compra" element={<FinalizarCompra carrito={carrito} />} />
                <Route path="/editar-perfil" element={<EditProfile />} />
                <Route path="/mis-pedidos" element={<MisPedidos />} />
                <Route path="/producto/:id" element={<ProductoDetalle agregarAlCarrito={agregarAlCarrito} />} />
            </Routes>
            </CarritoProvider>
        </UserProvider>
    );
}

export default App;
