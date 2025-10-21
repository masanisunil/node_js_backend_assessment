require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { sequelize } = require('./models');
const routes = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// routes
app.use('/api', routes);

// ✅ Better error handler
app.use((err, req, res, next) => {
  console.error("Error:", err);

  if (
    err.name === 'SequelizeValidationError' ||
    err.name === 'SequelizeUniqueConstraintError'
  ) {
    return res.status(400).json({
      error: err.errors?.[0]?.message || 'Validation failed'
    });
  }

  res.status(err.status || 500).json({
    error: err.message || 'Server error'
  });
});

const PORT = process.env.PORT || 3000;
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log('Database synced');
    app.listen(PORT, () => console.log('Server started on port', PORT));
  })
  .catch((err) => {
    console.error('Failed to sync DB', err);
  });
