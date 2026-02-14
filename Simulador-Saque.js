const contas = [{
    id: 21,
    usuário: "James",
    saldo: 9509,
    ativo: true
},{
    id: 22,
    usuário: "Robson",
    saldo: 6979,
    ativo: false
},{
    id: 1,
    usuário: "Jason",
    saldo: 10023,
    ativo: true}]

function sacarDinheiro (ID, valor){
 const conta = contas.find(c => c.id === ID)
    if(!conta || conta.ativo === false){
        return `Conta Inexistente, Ou Inativa.`
    }if (conta.saldo < valor){
        return `Saldo Insuficiente.`
    }
    conta.saldo -= valor
        return `Saque bem sucedido, Conta: ${conta.usuário} no valor de: ${valor}, Saldo restante em sua conta: ${conta.saldo}`
}
console.log(sacarDinheiro(22, 120))