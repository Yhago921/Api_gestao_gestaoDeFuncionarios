const DataTypes = require("sequelize");
const departamento = require("./departamento.model");

const createDepartamento = async (req, res) => {
  try {
    const { nome, descricao } = req.body;
    if (!nome || !descricao) {
      return res
        .status(400)
        .json({ retorno: "Todos os campos são obrigatórios!" });
    }

    const departamentojaExiste = await departamento.findOne({
      where: {
        nome: nome,
      },
    });
    if (departamentojaExiste) {
      return res.status(400).json({ retorno: "Este departamento já Existe" });
    }

    await departamento.create({
      nome,
      descricao,
    });

    return res.status(201).json({ retorno: "Departamento criado com sucesso" });
  } catch (erro) {
    console.log(erro);
    return res
      .status(500)
      .json({ retorno: "Ups! Houve um erro no servidor. Tente mais tarde!" });
  }
};

module.exports = createDepartamento;
