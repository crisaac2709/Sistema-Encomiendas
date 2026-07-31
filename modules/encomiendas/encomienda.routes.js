const express = require('express');
const router = express.Router();
const EncomiendaController = require('./encomienda.controller.js');

router.post('/create', EncomiendaController.crearEncomienda);
router.get('/list', EncomiendaController.listarEncomiendas);

module.exports = router;