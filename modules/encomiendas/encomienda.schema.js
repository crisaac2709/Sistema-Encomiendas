const { z } = require('zod');

const encomiendaSchema = z.object({
  // Código único (ej: "ENC-2026-001")
  codigo: z.string({
    required_error: 'El código es obligatorio',
  }).min(3, 'El código debe tener al menos 3 caracteres').optional(),

  // ID del remitente (debe existir)
  remitenteId: z.number({
    required_error: 'El ID del remitente es obligatorio',
  }).int().positive(),

  // ID del destinatario (debe existir)
  destinatarioId: z.number({
    required_error: 'El ID del destinatario es obligatorio',
  }).int().positive(),

  // Viaje ID opcional (puede no estar asignado aún)
  viajeId: z.number().int().positive().nullable().optional(),

  descripcion: z.string().max(255, 'La descripción es muy larga').optional(),

  // Peso: Acepta número o string numérico (ej: "12.50") y lo convierte a Float
  peso: z.coerce.number({
    required_error: 'El peso es obligatorio',
    invalid_type_error: 'El peso debe ser un número válido',
  }).positive('El peso debe ser mayor a 0'),

  // Precio: Convertido a número positivo
  precio: z.coerce.number({
    required_error: 'El precio es obligatorio',
    invalid_type_error: 'El precio debe ser un número válido',
  }).positive('El precio debe ser mayor a 0'),

  // Estado con el Enum permitido
  estado: z.enum(['registrada', 'en ruta', 'disponible', 'entregada'], {
    errorMap: () => ({ message: 'Estado de encomienda no válido' })
  }).default('registrada').optional(),

  // Fecha en formato AAAA-MM-DD
  fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Formato de fecha inválido (YYYY-MM-DD)'
  }).optional()
}).refine((data) => data.remitenteId !== data.destinatarioId, {
  message: 'El remitente y el destinatario no pueden ser la misma persona',
  path: ['destinatarioId'] // Asigna el error al campo destinatarioId
});

class EncomiendaResponse {
    constructor(id, remitente, destinatario, ruta, codigo, descripcion, peso, precio, estado, fecha) {
        this.id = id,
        this.remitente = remitente,
        this.destinatario = destinatario,
        this.ruta = ruta,
        this.codigo = codigo,
        this.descripcion = descripcion,
        this.peso = peso,
        this.precio = precio,
        this.estado = estado,
        this.fecha = fecha
    }
}

module.exports = { encomiendaSchema, EncomiendaResponse };