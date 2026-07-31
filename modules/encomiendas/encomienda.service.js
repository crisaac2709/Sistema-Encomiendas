const { Encomienda, Cliente, Viaje, Ruta } = require('../../models');
const { generarCodigoEncomienda } = require("../../utils/codeGenerator.js")
const { EncomiendaResponse } = require("./encomienda.schema.js")

class EncomiendaService {
  static async crearEncomienda(data) {
    const { 
      remitenteId, 
      destinatarioId, 
      viajeId, 
      descripcion, 
      peso, 
      precio, 
      fecha 
    } = data;

    // 1. Validar que el remitente exista en la BD
    const remitenteExiste = await Cliente.findByPk(remitenteId);
    if (!remitenteExiste) {
      throw new Error('El cliente remitente especificado no existe');
    }

    // 2. Validar que el destinatario exista en la BD
    const destinatarioExiste = await Cliente.findByPk(destinatarioId);
    if (!destinatarioExiste) {
      throw new Error('El cliente destinatario especificado no existe');
    }

    // 3. Si se proporciona un viajeId, verificar que exista y esté activo
    if (viajeId) {
      const viajeExiste = await Viaje.findByPk(viajeId);
      if (!viajeExiste) {
        throw new Error('El viaje especificado no existe');
      }

      if (['completado', 'cancelado', "en ruta"].includes(viajeExiste.estado)) {
        throw new Error(`No se puede asignar una encomienda a un viaje con estado "${viajeExiste.estado}"`);
      }
    }

    // 4. Validar que el código de la encomienda no esté duplicado
    const codigoGenerado = generarCodigoEncomienda()
    const codigoExiste = await Encomienda.findOne({ where: { codigo: codigoGenerado } });
    if (codigoExiste) {
      throw new Error(`Ya existe una encomienda registrada con el código "${codigoGenerado}"`);
    }

    // 5. Crear la encomienda (forzamos estado inicial a "registrada")
    const nuevaEncomienda = await Encomienda.create({
      codigo: codigoGenerado,
      remitenteId,
      destinatarioId,
      viajeId: viajeId || null,
      descripcion,
      peso,
      precio,
      estado: 'registrada',
      fecha: fecha || new Date().toISOString().split('T')[0] // Toma la fecha de hoy si no se envía
    });

    // 6. Retornar la encomienda creada con sus relaciones asociadas
    const encomiendaCreada = await Encomienda.findByPk(nuevaEncomienda.id, {
      include: [
        { model: Cliente, as: 'remitente', attributes: ['id', 'nombres', 'cedula'] },
        { model: Cliente, as: 'destinatario', attributes: ['id', 'nombres', 'cedula'] },
        { 
          model: Viaje, 
          as: 'viaje', 
          attributes: ['id', 'numeroBus', 'fecha', 'horaSalida'],
          include: [
            {
              model: Ruta,
              as: "ruta",
              attributes: ["id", "origen", "destino"],
            }
          ] 
        }
      ]
    });

    // posible error
    const ruta = `${encomiendaCreada.viaje.ruta.origen} - ${encomiendaCreada.viaje.ruta.destino}`

    // 7. Pasamos a una clase Response
    const encomiendaResponse = new EncomiendaResponse(
        encomiendaCreada.id,
        encomiendaCreada.remitente.nombres,
        encomiendaCreada.destinatario.nombres,
        ruta,
        encomiendaCreada.codigo,
        encomiendaCreada.descripcion,
        encomiendaCreada.peso,
        encomiendaCreada.precio,
        encomiendaCreada.estado,
        encomiendaCreada.fecha
    )

    return encomiendaResponse
  }

  static async listarEncomiendas() {
    const encomiendas = await Encomienda.findAll()

    if (!encomiendas || encomiendas.length === 0) {
      throw new Error("No hay encomiendas para mostrar todavia.")
    } 

    return encomiendas
  } 
}

module.exports = EncomiendaService;