const ViajeService = require("./viaje.service.js")
const {viajeSchema, estadoSchema} = require("./viaje.schema.js");

class ViajeController {
    static async crearViaje(req, res) {
        try {
            const data = req.body
            const validation = viajeSchema.safeParse(data)
            if (!validation.success) {
                return res.status(400).json({
                    success: false,
                    message: validation.error.issues.map(issue => issue.message)
                });
            }

            const viaje = await ViajeService.crearViaje(data) 
            return res.status(201).json({
                success: true,
                message: "Viaje creado correctamente",
                data: viaje
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    static async listarViajes(req, res) {
        try {
            const viajes = await ViajeService.listarViajes()
            return res.status(200).json({
                success: true,
                message: "Viajes encontrados correctamente",
                data: viajes
            })
        } catch(error) {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }
    }

    static async cambiarEstadoViaje(req, res) {
        try {
            const {viajeId} = req.params

            const validation = estadoSchema.safeParse(req.body);
            if (!validation.success) {
                return res.status(400).json({
                    success: false,
                    message: validation.error.issues.map(issue => issue.message)
                })
            }

            const {estado} = req.body
            const viaje = await ViajeService.cambiarEstadoViaje(viajeId, estado)

            return res.status(200).json({
                success: true,
                message: "Estado del viaje actualizado correctamente",
                data: viaje
            })
        } catch(error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }
}

module.exports = ViajeController