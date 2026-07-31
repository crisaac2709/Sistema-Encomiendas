const {z} = require("zod")

const rutaSchema = z.object({
    origen: z.string().min(3).max(60),
    destino: z.string().min(3).max(60)
})

class RutaResponse {
    constructor(id, origen, destino) {
        this.id = id,
        this.origen = origen,
        this.destino = destino
    }
}


module.exports = {rutaSchema, RutaResponse}