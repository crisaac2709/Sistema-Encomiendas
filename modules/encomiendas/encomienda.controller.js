const EncomiendaService = require('./encomienda.service.js');
const { encomiendaSchema } = require('./encomienda.schema.js');

class EncomiendaController {
  static async crearEncomienda(req, res) {
    try {
      // 1. Validar la estructura del cuerpo con Zod
      const validation = encomiendaSchema.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación en los datos enviados',
          errors: validation.error.issues.map((issue) => ({
            campo: issue.path.join('.'),
            mensaje: issue.message
          }))
        });
      }

      // 2. Llamar al servicio pasando únicamente los datos ya validados por Zod
      const nuevaEncomienda = await EncomiendaService.crearEncomienda(validation.data);

      // 3. Respuesta exitosa
      return res.status(201).json({
        success: true,
        message: 'Encomienda creada correctamente',
        data: nuevaEncomienda
      });

    } catch (error) {
      // Manejo de errores de negocio o servidor
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  static async listarEncomiendas(req, res) {
    try {
      const encomiendas = await EncomiendaService.listarEncomiendas()
      return res.status(200).json({
        success: true,
        message: "Encomiendas listadas correctamente",
        data: encomiendas
      })
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      })
    }
  }
}

module.exports = EncomiendaController;