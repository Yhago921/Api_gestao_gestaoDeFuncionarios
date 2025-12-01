const alunos = [
  { nome: "Ana", turma: "1A", nota: 8.2 },
  { nome: "Bruno", turma: "1A", nota: 6.9 },
  { nome: "Carla", turma: "1A", nota: 7.5 },
  { nome: "Diego", turma: "1A", nota: 9.1 },
  { nome: "Eduarda", turma: "1A", nota: 8.7 },
  { nome: "Felipe", turma: "1A", nota: 5.8 },
  { nome: "Gabriela", turma: "1A", nota: 7.3 },
  { nome: "Henrique", turma: "1A", nota: 6.5 },
  { nome: "Isabela", turma: "1A", nota: 9.4 },
  { nome: "João", turma: "1A", nota: 7.8 },
  { nome: "Kelly", turma: "1B", nota: 8.0 },
  { nome: "Lucas", turma: "1B", nota: 6.7 },
  { nome: "Mariana", turma: "1B", nota: 9.0 },
  { nome: "Nicolas", turma: "1B", nota: 5.5 },
  { nome: "Olívia", turma: "1B", nota: 8.3 },
  { nome: "Paulo", turma: "1B", nota: 6.2 },
  { nome: "Quésia", turma: "1B", nota: 7.7 },
  { nome: "Rafael", turma: "1B", nota: 8.9 },
  { nome: "Sofia", turma: "1B", nota: 9.5 },
  { nome: "Tiago", turma: "1B", nota: 7.0 },
  { nome: "Ursula", turma: "1C", nota: 8.1 },
  { nome: "Vitor", turma: "1C", nota: 6.3 },
  { nome: "Wesley", turma: "1C", nota: 7.4 },
  { nome: "Xavier", turma: "1C", nota: 5.9 },
  { nome: "Yasmin", turma: "1C", nota: 9.2 },
  { nome: "Zeca", turma: "1C", nota: 7.6 },
  { nome: "Amanda", turma: "1C", nota: 8.8 },
  { nome: "Bernardo", turma: "1C", nota: 6.1 },
  { nome: "Clara", turma: "1C", nota: 7.9 },
  { nome: "Daniel", turma: "1C", nota: 8.5 },
  { nome: "Elaine", turma: "1D", nota: 7.3 },
  { nome: "Fábio", turma: "1D", nota: 6.0 },
  { nome: "Gustavo", turma: "1D", nota: 8.4 },
  { nome: "Helena", turma: "1D", nota: 9.3 },
  { nome: "Igor", turma: "1D", nota: 7.2 },
  { nome: "Joana", turma: "1D", nota: 8.6 },
  { nome: "Kleber", turma: "1D", nota: 5.7 },
  { nome: "Larissa", turma: "1D", nota: 8.0 },
  { nome: "Matheus", turma: "1D", nota: 9.1 },
  { nome: "Natália", turma: "1D", nota: 7.8 },
];

let alunosporTurma = {};

for (let a = 0; a < alunos.length; a++) {
  let turma = alunos[a].turma;

  if (!alunosporTurma[turma]) {
    alunosporTurma[turma] = [];
  }

  alunosporTurma[turma].push(alunos[a]);

  for (let i = 0; i < alunosporTurma[turma].length; i++) {
    console.log(alunosporTurma[turma][i]);
  }
}

