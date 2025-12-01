const path = require("path");

require("dotenv").config({ path: path.resolve("../../.env") });

console.log(process.env.DB_dialect);

module.exports = {
  development: {
    username: process.env.DB_username,
    password: process.env.password,
    database: process.env.DB_name,
    host: process.env.DB_host,
    dialect: process.env.DB_dialect,
    logging: true,
  },
  test: {
    username: process.env.DB_username,
    password: process.env.password,
    database: process.env.DB_name,
    host: process.env.DB_host,
    dialect: process.env.DB_dialect,
    logging: true,
  },
  production: {
    username: process.env.DB_username,
    password: process.env.password,
    database: process.env.DB_name,
    host: process.env.DB_host,
    dialect: process.env.DB_dialect,
    logging: true,
  },
};
