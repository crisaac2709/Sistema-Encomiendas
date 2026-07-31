const express = require('express');
const {testingConnection} =  require('./database/conection.js');

const app = express();

// Importacion de routes
const routesUser = require('./modules/users/usuario.routes.js');
const routesCliente = require('./modules/clientes/cliente.routes.js');
const routesRutas = require('./modules/rutas/rutas.routes.js');
const routesViajes = require('./modules/viajes/viaje.routes.js');
const routesEncomiendas = require("./modules/encomiendas/encomienda.routes.js")

// Parsear json
app.use(express.json())

// Testing the connection to the database
testingConnection()

// rutas
app.use('/api/users', routesUser);
app.use('/api/clientes', routesCliente);
app.use('/api/rutas', routesRutas);
app.use("/api/viajes", routesViajes);
app.use("/api/encomiendas", routesEncomiendas);



module.exports = app