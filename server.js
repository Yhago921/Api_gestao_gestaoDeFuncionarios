const express = require("express");
const app = express();
const cors = require("cors");
const userRoutes = require("./src/modules/users/user.routes.js");
const funcionarioRoutes = require("./src/modules/funcionarios/funcionario.routes.js");
const cargoRoutes = require("./src/modules/cargo/cargo.routes.js");
const login = require("./src/auth/login.js");
const { logOut } = require("./src/auth/logout.js");
const sequelize = require("./src/database/index.js");
const departamentoRoutes = require("./src/modules/Departamento/departamento.route.js");
const upload = require("./src/config/multer.js");

const porta = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.use("/users", userRoutes);
app.use("/funcionarios", funcionarioRoutes);
app.use("/cargos", cargoRoutes);
app.use("/departamentos", departamentoRoutes);

app.post("/login", login);
app.post("/logout", logOut);

app.post("/", upload.single("foto"), (req, res) => {
  return res.json("Upload feito com sucesso");
});


sequelize
  .authenticate()
  .then(() => {
    console.log("Conectado com a base de dados");
    app.listen(porta, () => {
      console.log(`Servidor rodando na porta: ${porta} `);
    });
  })
  .catch(() => {
    console.log("Erro ao conectar-se com a base de dados.");
  });
