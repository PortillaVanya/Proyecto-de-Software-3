import React, { useState, useEffect } from "react";
import "../styles/Home.css";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";

const bannerPrincipalUrl = "http://localhost:4000/images/banner_principal.jpg";

const Home = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get("search");
  const categoriaSeleccionada = searchParams.get("categoria");

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/productos");
        setProductos(response.data);
      } catch (error) {
        console.error("Error al obtener los productos:", error);
      }
    };
    fetchProductos();
  }, []);

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/categorias");
        setCategorias(response.data);
      } catch (error) {
        console.error("Error al obtener las categorías:", error);
      }
    };
    fetchCategorias();
  }, []);


  // Filtrar productos según búsqueda y/o categoría seleccionada
  const filtrarProductos = (categoriaId) => {
    return productos.filter((producto) => {
      const coincideCategoria = categoriaId ? producto.categoria_id === categoriaId : true;
      const coincideBusqueda = searchQuery
        ? producto.nombre.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      return coincideCategoria && coincideBusqueda;
    });
  };

  return (
  <>
    <div className="home-container">
      <div className="banner">
        <img src={bannerPrincipalUrl} alt="Banner Principal" />
        <div className="banner-text">
          <h1>Bienvenido a Nuestra Tienda</h1>
          <p>Encuentra los mejores productos al mejor precio.</p>
        </div>
      </div>

      {/* Selector de Categorías */}
      <div className="categorias-selector">
        <button
          className={!categoriaSeleccionada ? "active" : ""}
          onClick={() => setSearchParams({})}
        >
          Todas
        </button>
        {categorias.map((categoria) => (
          <button
            key={categoria.id}
            className={categoriaSeleccionada === String(categoria.id) ? "active" : ""}
            onClick={() =>
              setSearchParams((prev) => {
                const params = new URLSearchParams(prev);
                params.set("categoria", categoria.id);
                return params;
              })
            }
          >
            {categoria.nombre}
          </button>
        ))}
      </div>

      {/* Mostrar productos */}
      {(searchQuery || categoriaSeleccionada) ? (
        <div className="productos">
          {filtrarProductos(parseInt(categoriaSeleccionada)).map((producto) => (
            <div key={producto.id} className="producto-card visible">
              <Link to={`/producto/${producto.id}`} className="producto-link">
                <img src={producto.imagen_url} alt={producto.nombre} />
                <h4>{producto.nombre}</h4>
                <p>${producto.precio}</p>
              </Link>
            </div>
          ))}
          {filtrarProductos(parseInt(categoriaSeleccionada)).length === 0 && (
            <p className="sin-resultados">No se encontraron productos.</p>
          )}
        </div>
      ) : (
        categorias.map((categoria) => {
          const productosDeCategoria = filtrarProductos(categoria.id);
          if (productosDeCategoria.length === 0) return null;
          return (
            <div key={categoria.id} className="categoria-seccion">
              <h2>{categoria.nombre}</h2>
              <div className="productos">
                {productosDeCategoria.map((producto) => (
                  <div key={producto.id} className="producto-card visible">
                    <Link to={`/producto/${producto.id}`} className="producto-link">
                      <img src={producto.imagen_url} alt={producto.nombre} />
                      <h4>{producto.nombre}</h4>
                      <p>${producto.precio}</p>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          );
        })
      )}

      <div className="banner-secundario">
        <h2>¡Ofertas especiales!</h2>
        <p>Descuentos exclusivos por tiempo limitado.</p>
      </div>
    </div>

    {/* Footer va FUERA del contenedor */}
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column">
          <h4>Contáctanos</h4>
          <p>Email: contacto@nuestratienda.com</p>
          <p>Teléfono: +57 300 123 4567</p>
          <p>Horario: Lun-Vie 9am - 6pm</p>
        </div>
        <div className="footer-column">
          <h4>Nuestra Tienda</h4>
          <p>Dirección: Calle 123 #45-67</p>
          <p>Ciudad: Bogotá, Colombia</p>
          <p>Envíos a todo el país</p>
        </div>
        <div className="footer-column">
          <h4>¿Quiénes somos?</h4>
          <p>
            Somos una tienda apasionada por ofrecer tecnología de calidad, con atención
            personalizada y un fuerte compromiso con la satisfacción de nuestros clientes.
          </p>
        </div>
      </div>
      <p>&copy; 2024 Nuestra Tienda - Todos los derechos reservados.</p>
    </footer>
  </>
);

};

export default Home;
