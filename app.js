let listaDeNumeroSorteados = [];
let limiteMaximo = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela (Tag, texto){
    let campo = document.querySelector(Tag);
    campo.innerHTML = texto; 
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function gerarNumeroAleatorio () {
    let numeroEscolhido = parseInt(Math.random() * limiteMaximo + 1);
    let quantidadeDeElementosNaLista = listaDeNumeroSorteados.length;

    if (quantidadeDeElementosNaLista == limiteMaximo ) {
       listaDeNumeroSorteados = [];
    }
    if (listaDeNumeroSorteados.includes(numeroEscolhido)) {
        gerarNumeroAleatorio();
    } else {
        listaDeNumeroSorteados.push(numeroEscolhido);
        console.log (listaDeNumeroSorteados);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector ('input');
    chute.value = '';
}

function reiniciarJogo () {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute ('disabled', true);
}

function exibirMensagemInicial (){
    exibirTextoNaTela ('h1', 'Jogo do Número Secreto');
    exibirTextoNaTela ('p', 'Digite Número de 1 a 10');

}

exibirMensagemInicial();

function verificarChute () {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
    exibirTextoNaTela('h1', 'Acertou!');
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativas = `Voçe descobriu o número secreto com ${tentativas} ${palavraTentativa}.`;
    exibirTextoNaTela('p', mensagemTentativas);
    document.getElementById ('reiniciar').removeAttribute ('disabled');
    } else {
        if (chute > numeroSecreto) {
        exibirTextoNaTela('p', 'O número secreto e menor');
    } else {
        exibirTextoNaTela('p', 'O número secreto e maior');
    }
    tentativas++;
    limparCampo();
   }
}