const sequelize = require("../../database");
const { DataTypes } = require("sequelize");
const departamento = require("../Departamento/departamento.model");

const cargo = sequelize.define("cargos", {
  idCargo: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  idDepartamento: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  descricao: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

cargo.belongsTo(departamento, {
  constraints: true,
  foreignKey: "idDepartamento",
});

departamento.hasMany(cargo, {
  constraints: true,
  foreignKey: "idDepartamento",
});

module.exports = cargo;
