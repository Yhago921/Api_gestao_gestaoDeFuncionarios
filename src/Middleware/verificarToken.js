const jwt = require("jsonwebtoken");
const path = require("path");
const { blacklist } = require("../auth/logout");

require("dotenv").config({ path: path.resolve("../.env") });

const verificarToken = (req, res, next) => {
  try {
    const authToken = req.headers["authorization"];
    if (!authToken) {
      return res.status(400).json({ mensagem: "Token não fornecido" });
    }
    const token = authToken.split(" ")[1];
    if (!token) {
      return res.status(400).json({ mensagem: "Token Inválido ou expirado" });
    }
    if (blacklist.includes(token)) {
      return res.status(400).json({ mensagem: "Token Inválido" });
    }
    const decoded = jwt.verify(token, process.env.SECRET_TOKEN);

    req.user = decoded;
    next();
  } catch (erro) {
    console.log(erro);
    return res
      .status(500)
      .json({ mensagem: "Erro interno do servidor ao verificar o token" });
  }
};

module.exports = verificarToken;
