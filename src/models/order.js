module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    total: DataTypes.FLOAT,
    status: { type: DataTypes.STRING, defaultValue: 'CREATED' },
    razorpay_order_id: DataTypes.STRING,
    razorpay_payment_id: DataTypes.STRING
  });
  return Order;
};
