const {z} = require('zod');

const UsuarioSchema = z.object({
    username: z.string().min(3, {message: "El nombre debe tener al menos 3 caracteres"}).max(40, {message: "El nombre no puede tener más de 40 caracteres"}),
    password: z.string().min(8),
    rol: z.string().min(3).max(20)
})


const UsuarioLoginSchema = z.object({
    username: z.string().min(3, {message: "El nombre debe tener al menos 3 caracteres"}).max(40, {message: "El nombre no puede tener más de 40 caracteres"}),
    password: z.string().min(8)
})


class UsuarioResponse {
    constructor(id, username, rol) {
        this.id = id;
        this.username = username;
        this.rol = rol;
    }
}

module.exports = {UsuarioSchema, UsuarioResponse, UsuarioLoginSchema};