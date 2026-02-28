require('dotenv').config(); // Carga las variables de entorno desde el archivo .env
const express = require('express');
const { auth } = require('express-oauth2-jwt-bearer');
const db = require('./models/db'); // Importa la conexión a MySQL

// Importa las rutas de productos y usuarios
const productRoutes = require('./routes/productRoutes'); 
const userRoutes = require('./routes/userRoutes'); 

// Importa las nuevas rutas de pedidos, detalles de pedidos y envios
const pedidoRoutes = require('./routes/pedidoRoutes');
const detallePedidoRoutes = require('./routes/detallePedidoRoutes');
const envioRoutes = require('./routes/envioRoutes');

//importa las rutas para roles
const roleRoutes = require('./routes/roleRoutes');

// Importa las rutas de pagos
const pagoRoutes = require('./routes/pagoRoutes');

// Importa las rutas de carrito
const carritoRoutes = require('./routes/carritoRoutes');

//importa las rutas de transportista
const transportistaRoutes = require('./routes/transportistaRoutes');

// Importa las rutas de categorias
const categoriasRoutes = require('./routes/categoriasRoutes');


const app = express(); // Inicializa la aplicación Express
const port = 3000; // Define el puerto del servidor

app.use(express.json()); // Middleware para procesar JSON en las solicitudes

// Configuración de Auth0 para proteger rutas
const checkJwt = auth({
    audience: process.env.AUTH0_AUDIENCE, // URL del API en Auth0
    issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}/`, 
    algorithms: ['RS256'] 
});

// Ruta de prueba para verificar que el servidor funciona
app.get('/', (req, res) => {
    res.send('API de la tienda online funcionando!');
});

// Usa las rutas protegidas con Auth0 para productos
app.use('/api/productos', checkJwt, productRoutes);

// Usa las rutas para usuarios sin protección
app.use('/api', userRoutes);

// Usa las rutas para pedidos, detalles de pedidos y envios
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/detalle-pedidos', detallePedidoRoutes);
app.use('/api/envios', envioRoutes);

// Usa las rutas para roles
app.use('/api/roles', roleRoutes);

// Usa las rutas para pagos
app.use('/api/pagos', pagoRoutes);

// Usa las rutas para carrito
app.use('/api/carrito', carritoRoutes);

// Usa las rutas para trasnportistas
app.use('/api/transportistas', transportistaRoutes);

// Usa las rutas para cate
app.use('/api/categorias', categoriasRoutes);


// Inicia el servidor en el puerto definido
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
