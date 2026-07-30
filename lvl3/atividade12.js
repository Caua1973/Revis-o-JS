let quantidade = 0;
let total = 0;
let maior = 0;
let menor = 0;

let preco = Number(prompt("Digite o preço do produto (0 para finalizar):"));

while (preco != 0) {

    quantidade++;
    total = total + preco;

    if (quantidade == 1) {
        maior = preco;
        menor = preco;
    }

    if (preco > maior) {
        maior = preco;
    }

    if (preco < menor) {
        menor = preco;
    }

    preco = Number(prompt("Digite o preço do produto (0 para finalizar):"));
}

let media = total / quantidade;

alert(
    "Quantidade de produtos: " + quantidade +
    "\nValor total: R$ " + total +
    "\nProduto mais caro: R$ " + maior +
    "\nProduto mais barato: R$ " + menor +
    "\nMédia dos preços: R$ " + media
);