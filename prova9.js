let aluno = {
    nome: "Luiz Alves",
    idade: 19,
    notas: [8, 7, 9],
    calcularMedia: function() {
        let soma = this.notas.reduce((acc, n) => acc + n, 0)
        return soma / this.notas.length
    }
}

let { nome, idade } = aluno
aluno.notas = [...aluno.notas, 10]

function verificarSituacao(media) {
    return media >= 7 ? "Aprovado" : "Reprovado"
}

console.log("Nome:", nome)
console.log("Idade:", idade)

for (let i = 0; i < aluno.notas.length; i++) {
    console.log(`Nota ${i + 1}:`, aluno.notas[i])
}

let mediaFinal = aluno.calcularMedia()
console.log("Média final:", mediaFinal)
console.log("Situação:", verificarSituacao(mediaFinal))