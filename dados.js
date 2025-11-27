export class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome
        this.idade = idade
        this.peso = peso
        this.altura = altura
        this.notas = notas
    }
    calcularCategoria() {
        if (this.idade >= 9 && this.idade <= 11) {
            return "Infantil"
        }
        if (this.idade >= 12 && this.idade <= 13) {
            return "Juvenil"
        }
        if (this.idade >= 14 && this.idade <= 15) {
            return "Intermediário"
        }
        if (this.idade >= 16 && this.idade <= 30) {
            return "Adulto"
        } else {
            return "Sem categoria"
        }
    }
    calcularIMC() {
        const imc = this.peso / Math.pow(this.altura, 2);
        return imc
    }
    calcularMediaValida() {
        const notasParaMedia = this.notas;
        if (notasParaMedia.length === 0) {
            return 0;
    }
        const soma = notasParaMedia.reduce((contador, valorTotal) => contador + valorTotal, 0);
        const media = soma / notasParaMedia.length;
        return media;
    }
    obtemNomeAtleta() {
        return this.nome;
    }
    obtemIdadeAtleta() {
        return this.idade;
    } 
    obtemPesoAtleta() {
        return this.peso;
    }
    obtemNotasAtleta() {
        return this.notas;
    }
    obtemCategoria() {
        return this.calcularCategoria();
    }
    obtemIMC() {
        return this.calcularIMC();
    }
    obtemMediaValida() {
        return this.calcularMediaValida();
    }
}

