const UsuarioService = require('./usuario.service.js');
const {UsuarioSchema} = require('./usuario.schema.js');

class UsuarioController {
    static async crearUsuario(req, res) {
        try {
            const data = req.body;
            const validation = UsuarioSchema.safeParse(data);
            if (!validation.success) {
                return res.status(400).json({
                    success: false,
                    message: validation.error.issues.map(issue => issue.message)
                });
            }
            const nuevoUsuario = await UsuarioService.createUsuario(data);

            return res.status(201).json({
                success: true,
                message: "Usuario creado exitosamente",
                data: nuevoUsuario
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    static async login(req, res) {
        try {
            const data = req.body;
            const token = await UsuarioService.login(data);
            return res.status(200).json({
                success: true,
                message: "Login exitoso",
                data: token
            });
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: error.message
            });
        }
    }
}


module.exports = UsuarioController;