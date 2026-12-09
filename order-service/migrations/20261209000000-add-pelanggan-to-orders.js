'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('orders', 'pelanggan_id', { type: Sequelize.INTEGER });
    await queryInterface.addColumn('orders', 'nama_pelanggan', { type: Sequelize.STRING });
    await queryInterface.addColumn('orders', 'kategori', { type: Sequelize.STRING });
  },

  async down (queryInterface) {
    await queryInterface.removeColumn('orders', 'kategori');
    await queryInterface.removeColumn('orders', 'nama_pelanggan');
    await queryInterface.removeColumn('orders', 'pelanggan_id');
  }
};
