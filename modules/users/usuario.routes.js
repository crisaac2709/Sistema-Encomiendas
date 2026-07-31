const {Router} = require('express');
const UsuarioController = require('./usuario.controller.js');

const router = Router();

router.post('/create', UsuarioController.crearUsuario);
router.post('/login', UsuarioController.login);

module.exports = router;