/*
Questão 4 - Faça um programa que leia duas matrizes numéricas de entrada e 
realize o  dot product delas, testando se possuem, realmente, valores numéricos.
Aluno: Natanael Lopes Mariano
*/
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function validarMatriz(matriz) {
    if (!Array.isArray(matriz)) {
        return false;
    }
    for (let linha of matriz) {
        if (!Array.isArray(linha)) {
            return false;
        }
        for (let valor of linha) {
            if (typeof valor !== "number" || isNaN(valor)) {
                return false;
            }
        }
    }
    return true;
}
function produtoMatrizes(A, B) {
    const linhasA = A.length;
    const colunasA = A[0].length;
    const linhasB = B.length;
    const colunasB = B[0].length;
    if (colunasA !== linhasB) {
        throw new Error(
            "Número de colunas da matriz A deve ser igual ao número de linhas da matriz B."
        );
    }
    let resultado = [];
    for (let i = 0; i < linhasA; i++) {
        resultado[i] = [];
        for (let j = 0; j < colunasB; j++) {
            let soma = 0;
            for (let k = 0; k < colunasA; k++) {
                soma += A[i][k] * B[k][j];
            }
            resultado[i][j] = soma;
        }
    }
    return resultado;
}
rl.question(
    'Digite a matriz A (ex: [[1,2],[3,4]]): ',
    (entradaA) => {
        rl.question(
            'Digite a matriz B (ex: [[5,6],[7,8]]): ',
            (entradaB) => {
                try {
                    const A = JSON.parse(entradaA);
                    const B = JSON.parse(entradaB);
                    if (!validarMatriz(A)) {
                        throw new Error("Matriz A inválida.");
                    }
                    if (!validarMatriz(B)) {
                        throw new Error("Matriz B inválida.");
                    }
                    const resultado = produtoMatrizes(A, B);
                    console.log("\nResultado:");
                    console.table(resultado);
                } catch (erro) {
                    console.log("Erro:", erro.message);
                }
                rl.close();
            }
        );
    }
);