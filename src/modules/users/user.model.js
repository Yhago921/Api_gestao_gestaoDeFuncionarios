const sequelize = require("../../database");
const { DataTypes, Sequelize } = require("sequelize");

const user = sequelize.define("users", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  apelido: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  numeroTelefone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  morada: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  dataNascimento: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  senha: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  fotografia: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  tipo: {
    type: DataTypes.ENUM("admin", "funcionario"),
    defaultValue: "funcionario",
    allowNull: false,
  },
});

module.exports = user;
