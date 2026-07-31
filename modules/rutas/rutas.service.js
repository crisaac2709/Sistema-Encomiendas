const {Ruta} = require("../../models")
const { Op } = require("sequelize");
const {RutaResponse} = require("./rutas.schema.js")

class RutaService {
    static async crearRuta(data) {
        
        const {origen, destino} = data
        const rutaExistente = await Ruta.findOne({
            where: {
                origen: {[Op.substring]: origen},
                destino: {[Op.substring]: destino},
            }
        })

        if (rutaExistente) {
            throw new Error("Esa ruta ya existe")
        }

        const ruta = await Ruta.create(data)
        const rutaResponse = new RutaResponse(ruta.id, ruta.origen, ruta.destino)
        return rutaResponse
    }

    static async listarRutas() {
        const rutas = await Ruta.findAll()

        if (!rutas || rutas.length === 0) {
            throw new Error("No se encontraron rutas")
        }

        const rutasResponse = rutas.map(ruta => {
            return new RutaResponse(ruta.id, ruta.origen, ruta.destino)
        });

        return rutasResponse;
    }
}


module.exports = RutaService