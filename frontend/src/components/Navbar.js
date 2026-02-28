import React, { useState, useEffect} from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";
import { useCarrito } from "../context/CarritoContext";


const Navbar = () => {
    const { carrito } = useCarrito();
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [showNavbar, setShowNavbar] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);


    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim()) {
            navigate(`/?search=${search.trim()}`);
        } else {
            navigate("/"); 
        }
    };

      const controlNavbar = () => {
    if (window.scrollY < lastScrollY) {
      setShowNavbar(true); 
    } else {
      setShowNavbar(false); 
    }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);

    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);

    return (
        <nav className={`navbar ${showNavbar ? "navbar-visible" : "navbar-hidden"}`}>
            <div className="navbar-content">
                <div className="navbar-left">
                    <Link to="/" className="nav-logo">🛍️ Virtual Pc</Link>
                    <Link to="/" className="nav-link">Inicio</Link>
                    <Link to="/dashboard" className="nav-link">Perfil</Link>
                          <Link to="/carrito" className="carrito-icono">Carrito 🛒
        {carrito.length > 0 && <span className="badge">{carrito.length}</span>}
      </Link>
                </div>

                <form onSubmit={handleSearch} className="search-form">
                    <input
                        type="text"
                        placeholder="Buscar productos..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button type="submit">🔍</button>
                </form>
            </div>
        </nav>
    );
};

export default Navbar;
