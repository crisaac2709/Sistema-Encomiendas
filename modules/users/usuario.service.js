const Usuario = require("./usuario.model.js");
const {encriptarPassword} = require('../../utils/encriptar.js');
const { compararPassword } = require('../../utils/desencriptar.js');
const {UsuarioResponse} = require('./usuario.schema.js');
const { generarToken } = require('../../jwt/token.js');
const { UsuarioLoginSchema } = require('./usuario.schema.js');

class UsuarioService {
    static async createUsuario(data) {
        try {
            const hashedPassword = await encriptarPassword(data.password);
            data.password = hashedPassword;
            const usuario = await Usuario.create(data);

            const usuarioResponse = new UsuarioResponse(usuario.id, usuario.username, usuario.rol);
            return usuarioResponse;
        } catch (error) {
            throw error;
        }
    }

    static async login(data) {
        try {
            const { username, password }= data
            const validation = UsuarioLoginSchema.safeParse(data);
            if (!validation.success) {
                throw new Error(validation.error.issues.map(issue => issue.message));
            }
            const usuarioExistente = await Usuario.findOne({ where: { username }});
            if (!usuarioExistente) {
                throw new Error("Usuario no encontrado");
            }

            const passwordMatch = await compararPassword(password, usuarioExistente.password);

            if (!passwordMatch) {
                throw new Error("Contraseña incorrecta");
            }

            const payload = {
                id: usuarioExistente.id,
                username: usuarioExistente.username,
                rol: usuarioExistente.rol
            };

            const token = generarToken(payload);
            console.log(token)
            return token;

        } catch (error) {
            throw error;
        }
    }
}

module.exports = UsuarioService;