module.exports = (sequelize, DataTypes) => {
  const ProductStore = sequelize.define('ProductStore', {
    stock: { type: DataTypes.INTEGER, defaultValue: 0 }
  });
  return ProductStore;
};
