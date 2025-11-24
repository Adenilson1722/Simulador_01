// 1°-- Questão
const dataJson = require('./dados.json')
console.log(dataJson.length)
console.log('Retornou: '+dataJson.length + ' Repasses')


////////////////////////////////////////////////////////////

//2°-- Questão
const sucessfull = dataJson.filter(item => item.status === 'sucesso')

//a) QTD total de repasses bem sucedidos

console.log('Foram: ' + sucessfull.length + ' repasses bem sucedidos.')

//b) QTD total de repasses bem sucedidos por orgão
console.log('QUantidade de repasses bem-sucedidos por órgão:')
const sucessfullByOrgan = dataJson.reduce((accumulator, item) =>{
    if(item.status === 'sucesso'){
        const orgao = item.orgao.trim()
        if (!accumulator[orgao]) {
            accumulator[orgao] = 0
        }
        accumulator[orgao] += 1
    }
    return accumulator
}, {})

console.log(sucessfullByOrgan)

//c) Valor total de repasses bem sucedidos

const sucessfullValor = sucessfull.reduce((acumulador, elemento) =>
    acumulador + elemento.valor
, 0)

console.log(`Valor total dos repasses bem-sucedidos é de: ${sucessfullValor}`)

//d) Valor total de repasses bem sucedidos por órgão
console.log('')
console.log('Valores bem-sucedidos por órgão:')
const valueByOrgan = dataJson.reduce((accumulator, item) =>{
    if(item.status === 'sucesso'){
        const orgao = item.orgao.trim()
        if (!accumulator[orgao]) {
            accumulator[orgao] = 0
        }
        accumulator[orgao] += item.valor
    }
    return accumulator
}, {})

console.log(valueByOrgan)

console.log('-------------------------------------------')

//////////////////////////////////////////////////////////////////////////////////////


//a) Quantidade total de repasses com falha

const failure = dataJson.filter(item => item.status === 'falha')
console.log('Foram: ' + failure.length + ' repasses que falharam.')

//b) Quantidade total de repasses com falha por órgão
console.log('')
console.log('Quantidade de falhas por órgão:')
const failureByOrgan = dataJson.reduce((accumulator, item) =>{
    if(item.status === 'falha'){
        const orgao = item.orgao.trim()
        if (!accumulator[orgao]) {
            accumulator[orgao] = 0
        }
        accumulator[orgao] += 1
    }
    return accumulator
}, {})

console.log(failureByOrgan)

//c) Quantidade total de repasses com falha por motivo
console.log('')
console.log('Quantidade de falhas por motivo:')
const failureByReason = dataJson.reduce((accumulator, item) =>{
    if(item.status === 'falha'){
        const motivo = item.motivo
        if (!accumulator[motivo]) {
            accumulator[motivo] = 0
        }
        accumulator[motivo] += 1
    }
    return accumulator
}, {})

console.log(failureByReason)

//d)Valor total de repasses com falha

const failureValor = failure.reduce((acumulador, elemento) =>
    acumulador + elemento.valor
, 0)
console.log(`O valor total de repasses com falhas é de: ${failureValor}`)

//e) Valor total de repasses com falha por órgão

console.log('')
console.log('Valores de repasses falhos por órgão:')
const valueByOrganFailure = dataJson.reduce((accumulator, item) =>{
    if(item.status === 'falha'){
        const orgao = item.orgao.trim()
        if (!accumulator[orgao]) {
            accumulator[orgao] = 0
        }
        accumulator[orgao] += item.valor
    }
    return accumulator
}, {})

console.log(valueByOrganFailure)

//f) Valor total de repasses com falha por motivo
console.log('')
console.log('Valor de repasses falhos por motivo:')
const valueByReason = dataJson.reduce((accumulator, item) =>{
    if(item.status === 'falha'){
        const motivo = item.motivo
        if (!accumulator[motivo]) {
            accumulator[motivo] = 0
        }
        accumulator[motivo] += item.valor
    }
    return accumulator
}, {})

console.log(valueByReason)


//Terceira questão

//Critérios de aceitação

//a) Detalhes do repasse com maior valor

console.log('-----------------------------')
console.log('Detalhes do maior repasse:')
const bigger = dataJson.reduce((accumulator, item) => {
    return item.valor > accumulator.valor ? item : accumulator
})

console.log(bigger)

//b) Detalhes do repasse com menor valor
console.log('')
console.log('Detalhes do menor repasse:')
const minor = dataJson.reduce((accumulator, item) => {
    return item.valor < accumulator.valor ? item : accumulator
})

console.log(minor)

//c)Dia com mais repasses

const diasComRepasse = {}
dataJson.forEach(item => {
    diasComRepasse[item.dataJson] =(diasComRepasse[item.dataJson] || 0) + 1
})

const diaComMaisRepasses = Object.keys(diasComRepasse).reduce((accumulator, item) => diasComRepasse[accumulator] > diasComRepasse[item] ? accumulator : item)
console.log(`dia com mais repasse: ${diaComMaisRepasses}: ${diasComRepasse[diaComMaisRepasses]} repasses`)
console.log('-------------------------------')


/// d.​ Órgão com mais repasses

const repassesPorgao = dataJson.reduce((accumulator, item) => {
    accumulator[item.orgao] = (accumulator[item.orgao] || 0) + 1
    return accumulator
}, {})

const orgaoComMaisRepasse = Object.keys(repassesPorgao).reduce((accumulator, item) =>
    repassesPorgao[accumulator] > repassesPorgao[item] ? accumulator : item
)

console.log(`Órgão com mais repasse: ${orgaoComMaisRepasse}: ${repassesPorgao[orgaoComMaisRepasse]} repasses`)
console.log('-------------------------------')


///e.​ Órgão com mais repasses com sucesso


const repassesSucessoPorgao = dataJson
    .filter(item => item.status === 'sucesso').reduce((accumulator, item) => {
        accumulator[item.orgao] = (accumulator[item.orgao] || 0) + 1
        return accumulator
    }, {})

const orgaoCMaisRepassesSucesso = Object.keys(repassesSucessoPorgao).reduce((accumulator, item) =>
    repassesSucessoPorgao[accumulator] > repassesSucessoPorgao[item] ? accumulator : item
)

console.log(`Órgão com mais repasses com sucesso: ${orgaoCMaisRepassesSucesso}: ${repassesSucessoPorgao[orgaoCMaisRepassesSucesso]} repasses`)
console.log('-------------------------------')


/// f.​ Órgão com mais repasses falhados

const repassesFalhaPorgao = dataJson
    .filter(item => item.status === 'falha').reduce((accumulator, item) => {
        accumulator[item.orgao] = (accumulator[item.orgao] || 0) + 1
        return accumulator
    }, {})

const orgaoCMaisRepassesFalha = Object.keys(repassesFalhaPorgao).reduce((accumulator, item) =>
    repassesFalhaPorgao[accumulator] < repassesFalhaPorgao[item] ? accumulator : item
)

console.log(`Órgão com mais repasses com falha: ${orgaoCMaisRepassesFalha}: ${repassesFalhaPorgao[orgaoCMaisRepassesFalha]} repasses`)
console.log('-------------------------------')

///g.​ Motivo de falha com mais repasses

const motivosFalha = {}
dataJson.filter(item => item.status === 'falha' && item.motivo).forEach(item => {
    motivosFalha[item.motivo] = (motivosFalha[item.motivo] || 0) + 1
})

const motivoComMaisFalhas = Object.keys(motivosFalha).reduce((accumulator, item) =>
    motivosFalha[accumulator] > motivosFalha[item] ? accumulator : item
)

console.log(`Maior motivo de falhas de repasse: ${motivoComMaisFalhas}: ${motivosFalha[motivoComMaisFalhas]} repasses`)
console.log('-------------------------------')


/// 5.​ História de Usuário 4: Apresentação Automática de Detalhes de Transações

const orgaoSeparado = 'Polícia Militar'
console.log('Órgão selecionado para análise: ' + orgaoSeparado)

const orgaoSelecionado = dataJson.filter(item => item.orgao === orgaoSeparado)
if(orgaoSelecionado.length > 0){
    orgaoSelecionado.forEach( item => {
        console.log(`Órgão: ${item.orgao} // Data: ${item.dataJson} // Status: ${item.status} // Motivo: ${item.motivo || 'N/A'} // Valor: R$ ${item.valor}`)
    })
}else{
    console.log('ERRO! Nenhuma transação encontrada para o órgão: ' + orgaoSeparado)
}    
console.log('-------------------------------')

// História 5

const motivosInvalidos = 
[
    "nao informado",
    "n/a",
    "indisponivel",
    "sem motivo"
]

const invalidas = dataJson.filter(item => {
    const erro = item.status === 'falha'

    const motivoIsolado = String(item.motivo || "").toLowerCase().trim()

    const motivoInvalido = motivoIsolado === "" ||motivosInvalidos.includes(motivoIsolado)
    return erro && motivoInvalido
})

console.log('Dados inválidos encontrados: ' + invalidas.length)
console.log('-------------------------------')

if (invalidas.length > 0){
    console.log('Foram encontradas falhas sem motivo declarado:')
    invalidas.forEach(item => {
        console.log(`Órgão: ${item.orgao} // Data: ${item.dataJson} // Valor: R$ ${item.valor}`)
    })
}else{
    console.log('Não foram encontradas nenhuma falha sem motivo.')
}
console.log('-------------------------------')

