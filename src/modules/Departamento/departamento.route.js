const express = require("express");
const createDepartamento = require("./departamento.controller");
const verificarToken = require("../../Middleware/verificarToken");
const eAdmin = require("../../Middleware/eAdmin");
const departamentoRoutes = express.Router();

departamentoRoutes.post(
  "/createDepartamento",
  verificarToken,
  eAdmin,
  createDepartamento
);

module.exports = departamentoRoutes;
