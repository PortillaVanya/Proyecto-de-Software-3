require('dotenv').config(); // Carga las variables de entorno desde el archivo .env
const express = require('express');
const cors = require("cors");

// Importa las rutas adaptadas al modelo dominio
const productRoutes = require('./routes/productRoutes');
const categoriasRoutes = require('./routes/categoriasRoutes');
const roleRoutes = require('./routes/roleRoutes');
const userRoutes = require('./routes/userRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const transportistaRoutes = require('./routes/transportistaRoutes'); 
const detallePedidoRoutes = require('./routes/detallePedidoRoutes'); 
const authRoutes = require('./routes/authRoutes'); // Importar las rutas de autenticación
const pagoRoutes = require('./routes/pagoRoutes');
const carritoRoutes = require('./routes/carritoRoutes');
const envioRoutes = require('./routes/envioRoutes');
const healthRoutes = require('./routes/healthRoutes');



const app = express(); // Inicializa la aplicación Express
app.use(express.static("public"));
app.use(cors());
app.use(express.json()); // Middleware para procesar JSON en las solicitudes
const port = 4000; // Define el puerto del servidor



// Usa las rutas adaptadas (sin protección de rutas con checkJwt)
app.use('/api/productos', productRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api', userRoutes); 
app.use('/api', pedidoRoutes);
app.use('/api', transportistaRoutes); 
app.use('/api', detallePedidoRoutes); 
app.use('/api', authRoutes); 
app.use('/api/pagos', pagoRoutes);
app.use('/api/carrito', carritoRoutes);
app.use('/api/envios', envioRoutes);
app.use('/api/health', healthRoutes);


// Ruta de prueba para verificar que el servidor funciona
app.get('/', (req, res) => {
    res.send('API de la tienda online funcionando!');
});

// Inicia el servidor en el puerto definido
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
