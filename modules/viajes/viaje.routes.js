const {Router} = require('express');
const { authenticateJWT } = require("../../middlewares/verificationJWT.js")
const {verificarRol} = require("../../middlewares/autorizacionRol.js")
const ViajeController = require("./viaje.controller.js")


const router = Router()


router.post("/create", authenticateJWT, verificarRol("ADMIN", "CAJERO"), ViajeController.crearViaje)
router.get("/list", authenticateJWT, verificarRol("ADMIN", "CAJERO"), ViajeController.listarViajes)
router.patch("/update-state/:viajeId", authenticateJWT, verificarRol("ADMIN", "CAJERO"), ViajeController.cambiarEstadoViaje)

module.exports = router