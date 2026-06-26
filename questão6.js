/*
Questão 6 - Faça um programa que teste a sua função com parâmetros válidos (vetores com 
diferentes profundidades de aninhamento) e parâmetros inválidos, mostrando os 
resultados no console.
Aluno: Natanael Lopes Mariano
*/
function minhaFlat(arr) {
    if (!Array.isArray(arr)) {
        return null;
    }
    let resultado = [];
    for (let elemento of arr) {
        if (Array.isArray(elemento)) {
            resultado.push(...minhaFlat(elemento));
        } else {
            resultado.push(elemento);
        }
    }
    return resultado;
}
//alguns testes
console.log(
    minhaFlat([1,[2,[3,4],5],6])
);
console.log(
    minhaFlat([1,[2,[3,[4,[5]]]]])
);
console.log(
    minhaFlat([[1,2],[3,4],[5]])
);
console.log(
    minhaFlat("teste")
);