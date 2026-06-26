/*
Questão 1 - Faça uma função Javascript, chamada “minhaSlice(arr,inicio,fim)”, que receba 
como parâmetros um arr de valores numéricos (você deve testar se são 
numéricos, caso contrário, a função deve retornar null);
o valor de início (“inicio”) e o valor de fim (“fim”),
ambos do tipo Number e inteiros. A função deve se comportar 
como a função “slice()” descrita anteriormente, inclusive, testando os valores 
diferentes de inteiro, retornando “[]”, para estes casos, e aceitando como 
parâmetro os valores inteiros negativos como parâmetro.  
Faça um programa que teste essa função criada com valores válidos e inválidos, 
mostrando que seu código funciona conforme os requisitos da função 
(funcionalidades ou “coisas que se deseja que a função faça”), descritos aqui. 
Aluno: Natanael Lopes Mariano
*/

function minhaSlice(arr, inicio = 0, fim = arr.length) {
    if (!Array.isArray(arr)) {
        return null;
    }
    for (let valor of arr) {
        if (typeof valor !== "number" || isNaN(valor)) {
            return null;
        }
    }
    if (typeof inicio !== "number" || typeof fim !== "number") {
        return [];
    }
    inicio = Math.floor(inicio);
    fim = Math.floor(fim);
    if (inicio < 0) {
        inicio = arr.length + inicio;
    }
    if (fim < 0) {
        fim = arr.length + fim;
    }
    if (inicio < 0) inicio = 0;
    if (fim > arr.length) fim = arr.length;
    let resultado = [];
    for (let i = inicio; i < fim; i++) {
        resultado.push(arr[i]);
    }
    return resultado;
}
//alguns testes
console.log("Teste 1:", minhaSlice([1,2,3,4,5], 0, 2));
console.log("Teste 2:", minhaSlice([1,2,3,4,5], -2));
console.log("Teste 3:", minhaSlice([1,2,3,4,5], 1.9, 4.8));
console.log("Teste 4:", minhaSlice([1,2,3,4,5], "a", 2));
console.log("Teste 5:", minhaSlice([1,2,"x",4], 0, 2));