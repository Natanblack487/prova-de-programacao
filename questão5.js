/*
Questão 5 - escreva uma função em JavaScript 
que receba dois parâmetros: um texto base (string) e uma substring de busca 
(string). 
A função deve localizar todas as ocorrências exatas da substring dentro do texto 
(a busca deve ser sensível a letras maiúsculas e minúsculas, ou seja, 
case-sensitive) e adicionar as tags HTML “<mark>” e “</mark>” imediatamente 
antes e depois de cada ocorrência encontrada.  
Aluno: Natanael Lopes Mariano
*/
function destacarTermo(texto, termo) {
    if (
        typeof texto !== "string" ||
        typeof termo !== "string"
    ) {
        return -1;
    }
    if (termo === "") {
        return null;
    }
    if (!texto.includes(termo)) {
        return null;
    }
    return texto
        .split(termo)
        .join(`<mark>${termo}</mark>`);
}
//alguns testes
console.log(
    "Teste 1:",
    destacarTermo(
        "JavaScript é ótimo. JavaScript é poderoso.",
        "JavaScript"
    )
);
console.log(
    "Teste 2:",
    destacarTermo(
        "JavaScript é ótimo.",
        "Python"
    )
);
console.log(
    "Teste 3:",
    destacarTermo(
        123,
        "JavaScript"
    )
);
console.log(
    "Teste 4:",
    destacarTermo(
        "A prototipagem é essencial.",
        "prototipagem"
    )
);