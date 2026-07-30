let valor = Number(prompt("Digite um valor inteiro:"));

let notas200 = 0;
while (valor >= 200) {
    valor = valor - 200;
    notas200++;
}

let notas100 = 0;
while (valor >= 100) {
    valor = valor - 100;
    notas100++;
}

let notas50 = 0;
while (valor >= 50) {
    valor = valor - 50;
    notas50++;
}

let notas20 = 0;
while (valor >= 20) {
    valor = valor - 20;
    notas20++;
}

let notas10 = 0;
while (valor >= 10) {
    valor = valor - 10;
    notas10++;
}

let notas5 = 0;
while (valor >= 5) {
    valor = valor - 5;
    notas5++;
}

let notas2 = 0;
while (valor >= 2) {
    valor = valor - 2;
    notas2++;
}

let notas1 = valor;

alert(
    "Notas de 200: " + notas200 +
    "\nNotas de 100: " + notas100 +
    "\nNotas de 50: " + notas50 +
    "\nNotas de 20: " + notas20 +
    "\nNotas de 10: " + notas10 +
    "\nNotas de 5: " + notas5 +
    "\nNotas de 2: " + notas2 +
    "\nNotas de 1: " + notas1
);