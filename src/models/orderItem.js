module.exports = (sequelize, DataTypes) => {
  const OrderItem = sequelize.define('OrderItem', {
    quantity: DataTypes.INTEGER,
    price_snapshot: DataTypes.FLOAT,
    productName: DataTypes.STRING
  });
  return OrderItem;
};
