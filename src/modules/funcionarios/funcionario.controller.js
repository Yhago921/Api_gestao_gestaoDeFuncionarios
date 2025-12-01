const cargo = require("../cargo/cargo.model");
const user = require("../users/user.model.js");
const funcionario = require("./funcionario.model.js");

const createFuncionario = async (req, res) => {
  try {
    const { idCargo, salario, id_User } = req.body;

    if (!id_User || !idCargo || !salario) {
      return res
        .status(400)
        .json({ retorno: "Todos os campos são obrigatórios!" });
    }
    if (isNaN(salario)) {
      return res
        .status(400)
        .json({ retorno: "Por favor, digite um valor válido!" });
    }
    const encontrarUsuario = await user.findByPk(id_User);
    if (!encontrarUsuario) {
      return res.status(400).json({ retorno: "Usuário não encontrado!" });
    }
    const encontrarCargo = await cargo.findByPk(idCargo);

    if (!encontrarCargo) {
      return res.status(400).json({ retorno: "Cargo não encontrado!" });
    }

    await funcionario.create({
      id_User,
      idCargo,
      salario,
    });

    return res.status(201).json({ retorno: "Funcionário criado com sucesso" });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ retorno: "Ups! Houve um erro no servidor. Tente mais tarde!" });
  }
};

module.exports = createFuncionario;
