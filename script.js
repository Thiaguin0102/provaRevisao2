const aluno01 = {
    nome : 'Thiago Feitosa',
    idade: 18,
    notas: [10, 8, 7]
}

//spread operator
aluno01.notas = [...aluno01.notas, 9];

// Calcular Média

function calcularMedia() {
    let somador = 0
    aluno01.notas.forEach(e => {
        somador += e
    });
    const media = (somador / aluno01.notas.length).toFixed(1)
    return media
}

// Desestrutruração
const {idade, nome} = aluno01
console.log(`Nome do Aluno: ${nome} ------ Idade do Aluno: ${idade} anos`)

function verificarSituacao(media){
    let indices = 1
    for (let nota of aluno01.notas){
        console.log(`Nota 0${indices}: ${nota}`)
        indices++
    }
    console.log(`Média Final: ${media}`)
    if (media >= 7){
        console.log(`Aluno:${aluno01.nome} - Situacão: Aprovado`)
    }else{
        console.log(`Aluno:${aluno01.nome} - Situacão: Reprovado`)
    }
}
const mediaFinal = calcularMedia()
verificarSituacao(mediaFinal)