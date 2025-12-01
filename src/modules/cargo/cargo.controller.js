const departamento = require("../Departamento/departamento.model");
const user = require("../users/user.model");
const cargo = require("./cargo.model");

const createCargo = async (req, res) => {
  try {
    const { nome, descricao, idDepartamento } = req.body;

    if (!nome || !descricao || !idDepartamento) {
      return res
        .status(400)
        .json({ retorno: "Todos os campos são obrigatórios!" });
    }

    const departamentoExiste = await departamento.findByPk(idDepartamento);

    if (!departamentoExiste) {
      return res.status(400).json({ retorno: "Departamento não encontrado!" });
    }

    const cargoExiste = await cargo.findOne({
      where: {
        nome: nome,
      },
    });

    if (cargoExiste) {
      return res.status(400).json({ retorno: "Este cargo cargo já Existe" });
    }

    await cargo.create({
      nome,
      descricao,
      idDepartamento,
    });

    return res.status(201).json({ retorno: "Cargo cadastrado com sucesso" });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ retorno: "Ups! Houve um erro no servidor. Tente mais tarde!" });
  }
};

const listCargos = async (req, res) => {
  try {
    const todosCargos = await cargo.findAll({
      include: [departamento],
    });

    return res.json(todosCargos);
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ retorno: "Ups! Houve um erro no servidor. Tente mais tarde!" });
  }
};
module.exports = { createCargo, listCargos };
