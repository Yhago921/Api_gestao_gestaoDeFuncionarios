const sequelize = require("../../database");
const { DataTypes } = require("sequelize");
const cargo = require("../cargo/cargo.model.js");
const user = require("../users/user.model.js");

const funcionario = sequelize.define("funcionarios", {
  id_funcionario: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
  },
  id_User: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  idCargo: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  salario: {
    type: DataTypes.DECIMAL,
    allowNull: false,
  },
});

funcionario.belongsTo(cargo, {
  constraint: true,
  foreignKey: "idCargo",
});

cargo.hasMany(funcionario, {
  constraint: true,
  foreignKey: "idCargo",
});

funcionario.belongsTo(user, {
  constraint: true,
  foreignKey: "id",
});

module.exports = funcionario;
