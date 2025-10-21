module.exports = (sequelize, DataTypes) => {
  const CartItem = sequelize.define('CartItem', {
    quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
    price_snapshot: DataTypes.FLOAT
  });
  return CartItem;
};
