let numero = Number(prompt("Digite um número:"));

let divisores = 0;
let tentativas = 0;

for (let i = 1; i <= numero; i++) {

    tentativas++;

    if (numero % i == 0) {
        divisores++;
    }
}

if (divisores == 2) {
    alert(
        "O número " + numero + " é primo." +
        "\nDivisões necessárias: " + tentativas
    );
} else {
    alert(
        "O número " + numero + " não é primo." +
        "\nDivisões necessárias: " + tentativas
    );
}