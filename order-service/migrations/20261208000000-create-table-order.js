'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('orders', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      email: { allowNull: false, type: Sequelize.STRING },
      product_kode: { allowNull: false, type: Sequelize.INTEGER },
      nama_product: { allowNull: false, type: Sequelize.STRING },
      harga: { allowNull: false, type: Sequelize.INTEGER },
      jumlah: { allowNull: false, type: Sequelize.INTEGER },
      total: { allowNull: false, type: Sequelize.INTEGER },
      status: { allowNull: false, type: Sequelize.STRING, defaultValue: 'pending' },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('orders');
  }
};
