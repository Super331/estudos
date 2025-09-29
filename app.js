alert('Bem vindo ao jogo');
let numeroSecreto= 2;
console.log (numeroSecreto)
let chute = prompt('Escolha um numero entre 1 e 10');
console.log(chute)
//se o chute for igual ao numero secreto
if (chute == numeroSecreto) {
    alert(`isso ai voce descobriu o numero secreto ${numeroSecreto}` );
}else{
    alert('voce errou')
}
console.log('Resultado da Comparação',chute==numeroSecreto)
console.log('valor de numero secreto',numeroSecreto);
alert(`o numero secreto era`+numeroSecreto)