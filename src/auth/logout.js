let blacklist = [];

const logOut = (req, res) => {
  try {
    const authToken = req.headers["authorization"];
    if (!authToken) {
      return res.status(400).json({ mensagem: "Token não fornecido" });
    }
    const token = authToken.split(" ")[1];
    if (!token) {
      return res.status(400).json({ mensagem: "Token Inválido ou expirado" });
    }

    return res.status(200).json({ retorno: "Sessão terminada com sucesso" });
  } catch (erro) {
    console.log(erro);
    return res.status(500).json({ retorno: "Erro interno do servidor" });
  }
};

module.exports = { logOut, blacklist };
