const {Router} = require('express');
const { authenticateJWT } = require("../../middlewares/verificationJWT.js")
const {verificarRol} = require("../../middlewares/autorizacionRol.js")
const RutaController = require("./rutas.controller.js")


const router = Router()


router.post("/create", authenticateJWT, verificarRol("ADMIN", "CAJERO"), RutaController.crearRuta)
router.get("/list", authenticateJWT, verificarRol("ADMIN", "CAJERO"), RutaController.listarRutas)


module.exports = router