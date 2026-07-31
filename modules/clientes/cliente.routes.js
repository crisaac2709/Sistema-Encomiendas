const {Router} = require('express');
const ClienteController = require('./cliente.controller.js');
const { authenticateJWT } = require("../../middlewares/verificationJWT.js")
const {verificarRol} = require("../../middlewares/autorizacionRol.js")

const router = Router();

router.post('/create', authenticateJWT, verificarRol("ADMIN"), ClienteController.crearCliente);
router.get('/list', authenticateJWT, verificarRol("ADMIN"), ClienteController.listarClientes);

module.exports = router;