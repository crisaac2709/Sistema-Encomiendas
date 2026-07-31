const {rutaSchema} = require("./rutas.schema.js")
const RutaService = require("./rutas.service.js")

class RutaController {
    static async crearRuta(req, res) {
        try {
            const data = req.body
            const validation = rutaSchema.safeParse(data) 

            if (!validation.success) {
                return res.status(400).json({
                    success: false,
                    message: validation.error.issues.map(issue => issue.message)
                })
            }

            const ruta = await RutaService.crearRuta(data)

            return res.status(201).json({
                success: true,
                message: "Ruta creada correctamente",
                data: ruta,
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            })
        }
    }

    static async listarRutas(req, res) {
        try {
            const rutas = await RutaService.listarRutas()
            return res.status(200).json({
                success: true,
                message: "Rutas encontradas correctamente",
                data: rutas
            })
        } catch(error) {
            return res.status(400).json({
                success: true,
                message: error.message
            })
        }
    }
}


module.exports = RutaController