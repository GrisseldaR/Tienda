const express = requirem('express');
const cors = require ('cors');

// Importamos el archivo de rutas 
const productoRoutes = require ('./routes/producto.routes');

const app = express();
const port = 3000;

app.use(cors()); // Permite peticiones de tu fronted
app.use(express.json ()); // permite resibir datos JSON en los POS

// Le decimos a la app que use las rutas 
// Todas va a empezar con el prefilo/api/productos 

app.use('/api/productos', productoRoutes);

// Encender el servidor 
app.listen(port, () => { 
    console.long('Servidor de la tienda corriendo en http://localhost:${port}');
});