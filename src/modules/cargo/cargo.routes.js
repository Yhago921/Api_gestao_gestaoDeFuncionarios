const express = require("express");
const createCargo = require("./cargo.controller");
const verificarToken = require("../../Middleware/verificarToken");
const eAdmin = require("../../Middleware/eAdmin");

const cargoRoutes = express.Router();

cargoRoutes.post(
  "/createCargo",
  verificarToken,
  eAdmin,
  createCargo.createCargo
);
cargoRoutes.get("/listCargos", createCargo.listCargos);
module.exports = cargoRoutes;
