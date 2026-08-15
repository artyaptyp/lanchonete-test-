// Calculadora simples em JavaScript
// Roda no terminal com: node calculadora.js

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Funções básicas da calculadora
function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "Erro: não é possível dividir por zero";
  }
  return a / b;
}

// Início do programa
console.log("=== Calculadora Simples ===");

rl.question("Digite o primeiro número: ", function (num1) {
  rl.question("Digite a operação (+, -, *, /): ", function (operacao) {
    rl.question("Digite o segundo número: ", function (num2) {

      // Converte o texto digitado para número
      const a = parseFloat(num1);
      const b = parseFloat(num2);

      let resultado;

      if (operacao === "+") {
        resultado = somar(a, b);
      } else if (operacao === "-") {
        resultado = subtrair(a, b);
      } else if (operacao === "*") {
        resultado = multiplicar(a, b);
      } else if (operacao === "/") {
        resultado = dividir(a, b);
      } else {
        resultado = "Operação inválida!";
      }

      console.log("Resultado: " + resultado);

      rl.close();
    });
  });
});
