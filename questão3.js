/*
Questão 3 - Faça um programa que leia dois Arrays de valores numéricos 
(Number) fornecido pelo usuário, no formato “[n,n,n]”, testando se os valores do 
Arrays digitados são realmente numéricos (Number), retornando uma mensagem 
de erro caso os valores não sejam válidos. Caso sejam válidos, você deverá 
executar uma operação de produto escalar dos Arrays fornecidos. Note que você 
deverá criar uma função de multiplicação de vetores (que pode chamar de 
“produtoEscalarVet(a,b)”).
Aluno: Natanael Lopes Mariano
*/
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function validarVetor(vetor) {
    if (!Array.isArray(vetor)) {
        return false;
    }
    for (let valor of vetor) {
        if (typeof valor !== "number" || isNaN(valor)) {
            return false;
        }
    }
    return true;
}
function produtoEscalarVet(a, b) {
    if (a.length !== b.length) {
        throw new Error(
            "Os vetores devem possuir o mesmo tamanho."
        );
    }
    let soma = 0;
    for (let i = 0; i < a.length; i++) {
        soma += a[i] * b[i];
    }
    return soma;
}
rl.question(
    "Digite o primeiro vetor (ex: [1,2,3]): ",
    (entradaA) => {
        rl.question(
            "Digite o segundo vetor (ex: [4,5,6]): ",
            (entradaB) => {
                try {
                    const vetorA = JSON.parse(entradaA);
                    const vetorB = JSON.parse(entradaB);
                    if (!validarVetor(vetorA)) {
                        throw new Error(
                            "Primeiro vetor inválido."
                        );
                    }
                    if (!validarVetor(vetorB)) {
                        throw new Error(
                            "Segundo vetor inválido."
                        );
                    }
                    const resultado =
                        produtoEscalarVet(
                            vetorA,
                            vetorB
                        );
                    console.log(
                        "\nProduto Escalar =",
                        resultado
                    );
                } catch (erro) {
                    console.log(
                        "\nErro:",
                        erro.message
                    );
                }
                rl.close();
            }
        );
    }
);