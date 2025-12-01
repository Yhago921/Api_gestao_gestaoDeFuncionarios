const express = require("express");
const createUser = require("./user.controller");
const verificarToken = require("../../Middleware/verificarToken.js");
const eAdmin = require("../../Middleware/eAdmin.js");
const upload = require("../../config/multer.js");
const userRoutes = express.Router();

userRoutes.post(
  "/createUser",
  verificarToken,
  eAdmin,
  upload.single("foto"),
  createUser.createUser
);
userRoutes.post(
  "/updateUser/:idUser",
  verificarToken,
  eAdmin,
  createUser.updateUser
);

module.exports = userRoutes;
