import { Atleta } from './dados.js'

const atletas = [
    new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]),
    new Atleta("Fernando Puntel", 25, 75, 1.85, [9.5, 9.0, 8.8, 9.1, 9.3]),
    new Atleta("Daiane Jelinsky", 22, 58, 1.68, [10, 9.8, 9.9, 10, 9.7]),
    new Atleta("Bruno Castro", 21, 65, 1.73, [8.5, 7.5, 8.0, 8.2, 7.9])
];

const resultados = atletas.map(atleta => { 
    return {
        Nome: atleta.obtemNomeAtleta(),
        Idade: atleta.obtemIdadeAtleta(),
        Peso: atleta.obtemPesoAtleta(),
        Altura: atleta.altura, 
        Notas: atleta.obtemNotasAtleta().join(', '),
        Categoria: atleta.calcularCategoria(), 
        IMC: atleta.calcularIMC().toFixed(2), 
        MediaValida: atleta.calcularMediaValida().toFixed(2)
    };
});

console.log("--- RESULTADOS COMPLETOS DOS ATLETAS ---");
console.log(resultados);
