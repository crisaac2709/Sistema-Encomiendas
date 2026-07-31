'use strict';
const {
  Model
} = require('sequelize');
const { rutaSchema } = require('../modules/rutas/rutas.schema');
module.exports = (sequelize, DataTypes) => {
  class Ruta extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Ruta.hasMany(models.Viaje, { foreignKey: "rutaId", as: "viajes" })
    }
  }
  Ruta.init({
    origen: DataTypes.STRING,
    destino: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Ruta',
  });
  return Ruta;
};