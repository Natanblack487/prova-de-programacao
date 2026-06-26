/*
Questão 2 - Crie uma função em Javascript, chamada 
“minhaIndexOf(arr,valor,inicio)” que se comporte conforme o método descrito. 
Faça um programa que use esta função e que demonstre que ela se comporta 
como deveria, conforme receba parâmetros válidos ou inválidos.  
Aluno: Natanael Lopes Mariano
*/
function minhaIndexOf(arr, valor, inicio = 0) {
    if (!Array.isArray(arr)) {
        return -1;
    }
    if (typeof inicio !== "number" || isNaN(inicio)) {
        return -1;
    }
    inicio = Math.floor(inicio);
    if (inicio < 0) {
        inicio = arr.length + inicio;
        if (inicio < 0) {
            inicio = 0;
        }
    }
    for (let i = inicio; i < arr.length; i++) {
        if (arr[i] === valor) {
            return i;
        }
    }
    return -1;
}
//alguns testes

console.log(minhaIndexOf([1,2,3,4], 3));
console.log(minhaIndexOf([1,2,3,4], 5));
console.log(minhaIndexOf([1,2,3,2], 2, 2));
console.log(minhaIndexOf([1,2,3,4], 2, -2));
console.log(minhaIndexOf([1,2,3,4], 1, -10));
console.log(minhaIndexOf("teste", 1));