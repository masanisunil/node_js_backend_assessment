module.exports = (sequelize, DataTypes) => {
  const Store = sequelize.define('Store', {
    name: DataTypes.STRING,
    code: DataTypes.STRING,
    contact: DataTypes.STRING,
    address: DataTypes.TEXT,
    lat: DataTypes.FLOAT,
    lng: DataTypes.FLOAT
  });
  return Store;
};
