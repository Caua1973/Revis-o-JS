let horas = Number(prompt("Digite as horas trabalhadas:"));
let valorHora = Number(prompt("Digite o valor da hora:"));

let salarioBruto = horas * valorHora;

let inss = salarioBruto * 0.08;
let valeTransporte = salarioBruto * 0.06;
let ir = salarioBruto * 0.10;

let salarioLiquido = salarioBruto - inss - valeTransporte - ir;

alert(
    "Salário Bruto: R$ " + salarioBruto +
    "\nINSS: R$ " + inss +
    "\nVale Transporte: R$ " + valeTransporte +
    "\nIR: R$ " + ir +
    "\nSalário Líquido: R$ " + salarioLiquido
);