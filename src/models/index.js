const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false,
  }
);

const db = { sequelize, Sequelize, DataTypes };

// Models
db.User = require('./user')(sequelize, DataTypes);
db.Customer = require('./customer')(sequelize, DataTypes);
db.Brand = require('./brand')(sequelize, DataTypes);
db.Category = require('./category')(sequelize, DataTypes);
db.Store = require('./store')(sequelize, DataTypes);
db.Product = require('./product')(sequelize, DataTypes);
db.ProductStore = require('./productStore')(sequelize, DataTypes);
db.CartItem = require('./cartItem')(sequelize, DataTypes);
db.Order = require('./order')(sequelize, DataTypes);
db.OrderItem = require('./orderItem')(sequelize, DataTypes);

// Associations
db.Brand.hasMany(db.Product, { foreignKey: 'brandId' });
db.Product.belongsTo(db.Brand, { foreignKey: 'brandId' });

db.Product.belongsToMany(db.Category, { through: 'ProductCategories' });
db.Category = db.Category; // keep reference

db.Product.belongsToMany(db.Store, { through: db.ProductStore });
db.Store.belongsToMany(db.Product, { through: db.ProductStore });

db.Customer.hasMany(db.CartItem, { foreignKey: 'customerId' });
db.CartItem.belongsTo(db.Product, { foreignKey: 'productId' });

db.Customer.hasMany(db.Order, { foreignKey: 'customerId' });
db.Order.hasMany(db.OrderItem, { foreignKey: 'orderId' });
db.OrderItem.belongsTo(db.Product, { foreignKey: 'productId' });

module.exports = db;
