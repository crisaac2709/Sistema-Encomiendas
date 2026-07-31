const crypto = require('crypto');

// Genera un código tipo: ENC-YYYY-ABC12
const generarCodigoEncomienda = () => {
  const anio = new Date().getFullYear();
  // Genera 5 caracteres alfanuméricos aleatorios en mayúsculas
  const aleatorio = crypto.randomBytes(3).toString('hex').toUpperCase().slice(0, 5);
  
  return `ENC-${anio}-${aleatorio}`;
};

module.exports = { generarCodigoEncomienda };