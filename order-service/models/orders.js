module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pelanggan_id: {
        type: DataTypes.INTEGER
    },
    nama_pelanggan: {
        type: DataTypes.STRING
    },
    product_kode: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    kategori: {
        type: DataTypes.STRING
    },
    nama_product: {
        type: DataTypes.STRING,
        allowNull: false
    },
    harga: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    jumlah: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    total: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'pending'
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'orders',
    timestamps: true
  });
  return Order;
}
