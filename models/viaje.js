'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Viaje extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Viaje.belongsTo(models.Ruta, { foreignKey: "rutaId", as: "ruta" });
      Viaje.hasMany(models.Encomienda, {foreignKey: "viajeId", as: "encomiendas"})
    }
  }
  Viaje.init({
    rutaId: DataTypes.INTEGER,
    numeroBus: DataTypes.INTEGER,
    fecha: DataTypes.DATEONLY,
    horaSalida: DataTypes.TIME,
    estado: {
      type: DataTypes.ENUM('programado', 'en ruta', 'completado', 'cancelado'), 
      defaultValue: 'programado',
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Viaje',
  });
  return Viaje;
};