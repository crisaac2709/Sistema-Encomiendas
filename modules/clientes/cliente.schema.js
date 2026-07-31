class ClienteResponse {
    constructor(id, nombres, correo, telefono) {
        this.id = id;
        this.nombres = nombres;
        this.correo = correo;
        this.telefono = telefono;
    }
}


const {z} = require('zod');

const ClienteSchema = z.object({
    nombres: z.string().min(1, {message: "El campo 'nombres' es obligatorio."}),
    correo: z.string().email({message: "El campo 'correo' debe ser un correo electrónico válido."}),
    telefono: z.string().min(10, {message: "El campo 'telefono' debe tener al menos 10 caracteres."}).optional()
});


module.exports = {
    ClienteSchema,
    ClienteResponse,
}