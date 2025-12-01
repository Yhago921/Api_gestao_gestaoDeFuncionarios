const nodemailer = require("nodemailer");

require("dotenv").config({ path: path.resolve("../../.env") });

const transport = nodemailer.createTransport({
  service: process.env.SERVICE_EMAIL_APP,
  auth: {
    user: process.env.USER_EMAIL_APP,
    pass: process.env.PASS_EMAIL_APP,
  },
});

async function enviarEmail(email, assunto, html, text) {
  const info = await transport.sendMail({
    from: '"Thiago António" <antoniothiago920@gmail.com>',
    to: email,
    subject: assunto,
    text: text,
    html: html,
  });

  info
    ? console.log("Email enviado com sucesso")
    : console.log("Erro ao enviar Email");
}

module.exports = enviarEmail;
