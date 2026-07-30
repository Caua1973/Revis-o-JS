let vitorias = Number(prompt("Digite o número de vitórias:"));
let empates = Number(prompt("Digite o número de empates:"));
let derrotas = Number(prompt("Digite o número de derrotas:"));

let jogos = vitorias + empates + derrotas;

let pontuacao = (vitorias * 3) + empates;

let aproveitamento = (pontuacao / (jogos * 3)) * 100;

let classificacao;

if (aproveitamento >= 80) {
    classificacao = "Excelente";
} else if (aproveitamento >= 60) {
    classificacao = "Bom";
} else if (aproveitamento >= 40) {
    classificacao = "Regular";
} else {
    classificacao = "Péssimo";
}

alert(
    "Pontuação: " + pontuacao +
    "\nAproveitamento: " + aproveitamento + "%" +
    "\nClassificação: " + classificacao
);
