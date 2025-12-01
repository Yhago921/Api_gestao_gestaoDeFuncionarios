const express = require("express");
const createFuncionario = require("./funcionario.controller");
const verificarToken = require("../../Middleware/verificarToken");
const eAdmin = require("../../Middleware/eAdmin");

const funcionarioRoutes = express.Router();

funcionarioRoutes.post(
  "/createFuncionario",
  verificarToken,
  eAdmin,
  createFuncionario
);

module.exports = funcionarioRoutes;
