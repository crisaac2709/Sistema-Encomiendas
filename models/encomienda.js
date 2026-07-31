'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Encomienda extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Encomienda.belongsTo(models.Cliente, {foreignKey: "remitenteId", as: "remitente"});
      Encomienda.belongsTo(models.Cliente, {foreignKey: "destinatarioId", as: "destinatario"});
      Encomienda.belongsTo(models.Viaje, {foreignKey: "viajeId", as: "viaje"})
    }
  }
  Encomienda.init({
    codigo: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true // Evita códigos de rastreo duplicados
    },
    remitenteId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    destinatarioId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    viajeId: {
      type: DataTypes.INTEGER,
      allowNull: true // Puede ser null al inicio si aún no se asigna a un viaje
    },
    descripcion: DataTypes.STRING,
    peso: {
      type: DataTypes.DECIMAL(8, 2), // Ej: 12.50 kg
      allowNull: false,
      get() {
        const value = this.getDataValue('peso');
        return value ? parseFloat(value) : null; // Para devolverlo como número y no como string
      }
    },
    precio: {
      type: DataTypes.DECIMAL(10, 2), // Ej: 15.00 $
      allowNull: false,
      get() {
        const value = this.getDataValue('precio');
        return value ? parseFloat(value) : null; // Para devolverlo como número y no como string
      }
    },
    estado: {
      type: DataTypes.ENUM('registrada', 'en ruta', 'disponible', 'entregada', 'cancelada'),
      defaultValue: 'registrada',
      allowNull: false
    },
    fecha: {
      type: DataTypes.DATEONLY,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'Encomienda',
    tableName: "Encomiendas",
  });
  return Encomienda;
};