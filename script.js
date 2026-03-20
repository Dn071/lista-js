//QUESTÃO 1

console.log("Olá, mundo! Bem-vindo ao JavaScript.");

//QUESTÃO 2

let nome = "João";
let idade = 20;
let cidade = "Salvador";
console.log(`Meu nome é ${nome}, tenho${idade}, anos e moro em ${cidade}.`);

//QUESTÃO 3

let a = 10;
let b = 5;
let soma = a + b;
console.log('Soma: ${soma}');

//QUESTÃO 4

let x = 8;
let y = 2;
console.log(`Soma: ${x} + ${y} = ${x + y}`);
console.log(`Subtração: ${x} - ${y} = ${x - y}`);
console.log(`Multiplicação: ${x} × ${y} = ${x * y}`);
console.log(`Divisão: ${x} ÷ ${y} = ${x / y}`);

//QUESTÃO 5


let idadeVerificada = 20;
if (idadeVerificada >= 18) {
  console.log("Maior de idade.");
} else {
  console.log("Menor de idade.");
}
 
//QUESTÃO 6
let numero = -7;
if (numero > 0) {
  console.log(`${numero} é positivo.`);
} else if (numero < 0) {
  console.log(`${numero} é negativo.`);
} else {
  console.log("O número é zero.");
}



let peso = 70;
let altura = 1.75;
let imc = peso / (altura * altura);
console.log(`Peso: ${peso} kg | Altura: ${altura} m`);
console.log(`IMC: ${imc.toFixed(2)}`);
 
if (imc < 18.5) {
  console.log("Classificação: Abaixo do peso.");
} else if (imc <= 24.9) {
  console.log("Classificação: Peso normal.");
} else if (imc <= 29.9) {
  console.log("Classificação: Sobrepeso.");
} else {
  console.log("Classificação: Obesidade.");
}
 
//QUESTÃO 8

let num1 = 15;
let num2 = 68;
let num3 = 45;
let maior = num1;
 
if (num2 > maior) maior = num2;
if (num3 > maior) maior = num3;
 
console.log(`Números: ${num1}, ${num2}, ${num3}`);
console.log(`O maior número é: ${maior}`);

//QUESTÃO 9

let celsius = 25;
let fahrenheit = (celsius * 9 / 5) + 32;
console.log(`${celsius}°C equivale a ${fahrenheit}°F`);

//QUESTÃO 10

let numeroParImpar = 7;
if (numeroParImpar % 2 === 0) {
  console.log(`${numeroParImpar} é par.`);
} else {
  console.log(`${numeroParImpar} é ímpar.`);
}
 

//QUESTÃO 11

let nota1 = 8;
let nota2 = 6;
let nota3 = 7;
let media = (nota1 + nota2 + nota3) / 3;
console.log(`Notas: ${nota1}, ${nota2}, ${nota3}`);
console.log(`Média: ${media.toFixed(2)}`);
 
if (media >= 7) {
  console.log("Situação: Aprovado.");
} else if (media >= 5) {
  console.log("Situação: Recuperação.");
} else {
  console.log("Situação: Reprovado.");
}
 
//QUESTÃO 12

let numeroInteiro = 10;
console.log(`Número:     ${numeroInteiro}`);
console.log(`Antecessor: ${numeroInteiro - 1}`);
console.log(`Sucessor:   ${numeroInteiro + 1}`);




















