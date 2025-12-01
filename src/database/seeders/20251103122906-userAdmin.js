const bcrypt = require("bcrypt");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "users",
      [
        {
          nome: "admin",
          apelido: "1",
          email: "adminGestaoFuncionario@gmail.com",
          numeroTelefone: "922222223",
          dataNascimento: "05-05-1995",
          morada: "Palanca, rua 2, edificio 20",
          senha: await bcrypt.hash("1234", 8),
          tipo: "admin",
          genero: "Masculino",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {},
};
