/* Criar uma função que espere como argumento um número e esse número precisa ser de 6 até 9. Caso um numero menor que 6 ou maior que 9 essa função deverá retornar um array vazio e um aviso no console que não é possível usar esse numero */

function gerarMega(qtdNumero) {
    if (qtdNumero < 6 || qtdNumero > 9) {
        console.log("Número inválido! Deve ser entre 6 e 9.");
        return [];
    }
    const numeros = [];
    while (numeros.length < qtdNumero) {
        const numeroAleatorio = Math.floor(Math.random() * 60) + 1;

        if (!numeros.includes(numeroAleatorio)) {
            numeros.push(numeroAleatorio);
        }
    }

    return numeros;
}

const numeroSorteado = gerarMega(6);
console.log(numeroSorteado);
