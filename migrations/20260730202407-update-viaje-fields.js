'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    // 1. Cambiar la columna fecha a DATEONLY
    await queryInterface.changeColumn('Viajes', 'fecha', {
      type: Sequelize.DATEONLY,
      allowNull: false
    });

    // 2. Agregar la restricción ÚNICA (evita duplicados de bus en mismo día y hora)
    await queryInterface.addConstraint('Viajes', {
      fields: ['numeroBus', 'fecha', 'horaSalida'],
      type: 'unique',
      name: 'unique_bus_fecha_hora'
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    // Revertir en caso de rollback
    await queryInterface.removeConstraint('Viajes', 'unique_bus_fecha_hora');
    await queryInterface.changeColumn('Viajes', 'fecha', {
      type: Sequelize.DATE,
      allowNull: true
    });
  }
};
