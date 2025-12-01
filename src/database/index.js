const path = require("path");

require("dotenv").config({ path: path.resolve("./.env") });

const Sequelize = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_name,
  process.env.DB_username,
  process.env.DB_password,
  {
    host: process.env.DB_host,
    dialect: process.env.DB_dialect,
  }
);

module.exports = sequelize;
