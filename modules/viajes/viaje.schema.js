const { z } = require('zod');

const viajeSchema = z.object({
  // ID entero positivo obligatoria
  rutaId: z.number({
    required_error: 'El ID de la ruta es obligatorio',
    invalid_type_error: 'rutaId debe ser un número entero',
  }).int().positive(),

  // Número de bus entero positivo
  numeroBus: z.number({
    required_error: 'El número de bus es obligatorio',
  }).int().positive(),

  // Fecha en formato AAAA-MM-DD
  fecha: z.string({
    required_error: 'La fecha es obligatoria',
  }).regex(/^\d{4}-\d{2}-\d{2}$/, { 
    message: 'Formato de fecha inválido. Debe ser YYYY-MM-DD' 
  }),

  // Hora en formato HH:MM o HH:MM:SS (24 hrs)
  horaSalida: z.string({
    required_error: 'La hora de salida es obligatoria',
  }).regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, { 
    message: 'Formato de hora inválido. Debe ser HH:MM o HH:MM:SS' 
  }),

  // Estado opcional o limitado a valores específicos (Enum)
  estado: z.enum(['programado', 'en ruta', 'completado', 'cancelado'], {
    errorMap: () => ({ message: 'Estado no válido' })
  }).default('programado').optional()
});

const estadoSchema = z.object({
  // Estado opcional o limitado a valores específicos (Enum)
  estado: z.enum(['programado', 'en ruta', 'completado', 'cancelado'], {
    errorMap: () => ({ message: 'Estado no válido' })
  })
})


class ViajeResponse {
    constructor(id, numeroBus, ruta, fecha, hora, estado) {
        this.id = id,
        this.numeroBus = numeroBus,
        this.ruta = ruta,
        this.fecha = fecha,
        this.hora = hora,
        this.estado = estado
    }
}

module.exports = { viajeSchema, ViajeResponse, estadoSchema };