const { where } = require("sequelize")
const {Viaje, Ruta, Encomienda} = require("../../models")
const { ViajeResponse } = require("./viaje.schema.js")
const {sequelize} = require("../../database/conection.js")

class ViajeService {
    static async crearViaje(data) {
        const {rutaId, numeroBus, fecha, horaSalida} = data

        // 1. Validar que la ruta exista
        const rutaExistente = await Ruta.findByPk(rutaId)
        if (!rutaExistente) {
            throw new Error("La ruta especificada no existe")
        }

        // 2. Validar que no sea en el pasado
        const fechaHoraViaje = new Date(`${fecha}T${horaSalida}`)
        if (fechaHoraViaje < new Date()) {
            throw new Error('No puedes programar un viaje para una fecha pasada.')
        }

        // 3. Validar disponibilidad del bus
        // Buscamos si el bus ya tiene un viaje ese MISMO día a esa MISMA hora
        const busOcupado = await Viaje.findOne({
            where: {
                numeroBus,
                fecha,
                horaSalida,
                estado: ["programado", "en ruta"]
            }
        })

        if (busOcupado) {
            throw new Error(`El bus #${numeroBus} ya tiene un viaje activo a esa misma hora.`)
        }

        // 4. Crear el viaje forzando el estado inicial
        const nuevoViaje = await Viaje.create({
            rutaId,
            numeroBus,
            fecha,
            horaSalida,
            estado: 'programado' 
        });

        const rutaViaje = `${rutaExistente.origen} - ${rutaExistente.destino}`
        const viajeResponse = new ViajeResponse(
            nuevoViaje.id, 
            nuevoViaje.numeroBus, 
            rutaViaje, 
            nuevoViaje.fecha, 
            nuevoViaje.horaSalida, 
            nuevoViaje.estado)

        return viajeResponse

    }

    static async listarViajes() {
        const viajes = await Viaje.findAll({
            include: [
                {
                    model: Ruta,
                    as: "ruta",
                    attributes: ["id", "origen", "destino"]
                }
            ]
        })

        if (!viajes || viajes.length === 0) {
            throw new Error("No se encontraron viajes")
        }

        const viajesReponse = viajes.map(viaje => {
            return new ViajeResponse(
                viaje.id,
                viaje.numeroBus,
                `${viaje.ruta.origen} - ${viaje.ruta.destino}`,
                viaje.fecha,
                viaje.hora,
                viaje.estado
            )
        });

        return viajesReponse;
    }

    static async cambiarEstadoViaje(viajeId, estado) {
        // Traemos el viaje
        const viaje = await Viaje.findOne({
            where: {id: viajeId},
            include: [
                {
                    model: Ruta,
                    as: "ruta",
                    attributes: ["id", "origen", "destino"]
                },
            ],
        })

        // Cuentas las encomiendas por separado
        const totalEncomiendas = await Encomienda.count({
            where: { viajeId }
        });

        if (!viaje) {
            throw new Error("Ese viaje no existe o no se encuentra")
        }

        console.log(`Viaje #${viaje.id} - Total de encomiendas ${totalEncomiendas}`)

        // Actualizamos estado del viaje
        await viaje.update({estado})
        console.log(`Viaje actualizado a estado: ${viaje.estado}`)
        
        if (estado === "en ruta") {
            // Si el estado del viaje es "en ruta" tambien lo agregamos a las encomiendas de ese viaje
            if (totalEncomiendas || totalEncomiendas > 0) {
                await Encomienda.update(
                {estado: "en ruta"},
                {where: {viajeId: viaje.id}}
            )
                console.log("Estado de encomiendas actualizado a 'en ruta' correctamente");
            }
            
        };

        const viajeResponse = new ViajeResponse(
            viaje.id,
            viaje.numeroBus,
            `${viaje.ruta.origen} - ${viaje.ruta.destino}`,
            viaje.fecha,
            viaje.hora,
            viaje.estado
        )

        return viajeResponse
    }   
}

module.exports = ViajeService


