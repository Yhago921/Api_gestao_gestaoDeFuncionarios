const eAdmin = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ mensagem: "Usuário não autenticado" });
    }

    //console.log(`Req.user = ${req.user.id}`);

    if (req.user.tipo !== "admin") {
      return res.status(403).json({
        mensagem: "Acesso negado.",
      });
    }

    next();
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
};

module.exports = eAdmin;
