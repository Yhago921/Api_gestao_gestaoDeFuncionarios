const user = require("./user.model.js");

const createUser = async (req, res) => {
  try {
    console.log(req.file)
    const { nome, apelido, email, numeroTelefone, morada, dataNascimento } =
      req.body;

    if (
      !nome ||
      !apelido ||
      !email ||
      !numeroTelefone ||
      !morada ||
      !dataNascimento
    ) {
      return res
        .status(400)
        .json({ retorno: "Todos os campos são obrigatórios!" });
    }
    const emailExiste = await user.findOne({
      where: {
        email: email,
      },
    });

    if (emailExiste) {
      return res.status(409).json({
        retorno: "Já existe alguém cadastrado com este email no sistema",
      });
    }
    await user.create({
      nome,
      apelido,
      email,
      morada,
      dataNascimento,
      numeroTelefone,
      fotografia: req.file ? req.file.path : null,
    });
    return res.status(201).json({ return: "Usuário criado com sucesso" });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ retorno: "Ups! Houve um erro no servidor. Tente mais tarde!" });
  }
};

const updateUser = async (req, res) => {
  try {
    const { idUser } = req.params;
    const { nome, apelido, email, numeroTelefone, morada, dataNascimento } =
      req.body;
    if (
      !nome ||
      !apelido ||
      !email ||
      !numeroTelefone ||
      !morada ||
      !dataNascimento
    ) {
      return res
        .status(400)
        .json({ retorno: "Todos os campos são obrigatórios!" });
    }
    const encontrarUsuario = await user.findByPk(idUser);

    if (!encontrarUsuario) {
      return res.status(400).json({ retorno: "Id do usuário não encontrado" });
    }
    await encontrarUsuario.update(
      {
        nome,
        apelido,
        email,
        numeroTelefone,
        morada,
        dataNascimento,
      },
      { where: { id: idUser } }
    );

    return res.status(200).json({ retorno: "Usuário actualizado com sucesso" });
  } catch (erro) {
    console.log(erro);
    return res.status(500).json({ retorno: "Erro interno do servidor" });
  }
};

module.exports = { createUser, updateUser };
