const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const path = require("path");
const user = require("../modules/users/user.model");

require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res
        .status(400)
        .json({ mensagem: "Todos os campos são obrigatórios." });
    }

    const usuario = await user.findOne({ where: { email } });
    if (!usuario) {
      return res.status(401).json({ mensagem: "Nome ou senha Incorreta!" });
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(401).json({ mensagem: "Senha incorreta." });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email,
        tipo: usuario.tipo,
      },
      process.env.SECRET_TOKEN,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      retorno: "Login realizado com sucesso!",
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        tipo: usuario.tipo,
      },
    });
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro interno no servidor." });
  }
};

module.exports = login;
