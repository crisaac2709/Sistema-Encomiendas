'use strict';

const { flattenError } = require('zod/v4/core');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Encomiendas', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      codigo: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      remitenteId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {model: "Clientes", key: "id"},
        onUpdate: "CASCADE",
        onDelete: "RESTRICT"
      },
      destinatarioId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Usuarios', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      viajeId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'Viajes', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      descripcion: {
        type: Sequelize.STRING
      },
      peso: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: false
      },
      precio: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      estado: {
        type: Sequelize.ENUM('registrada', 'en_ruta', 'disponible', 'entregada'),
        defaultValue: 'registrada',
        allowNull: false
      },
      fecha: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Encomiendas');
  }
};