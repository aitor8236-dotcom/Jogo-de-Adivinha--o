// Variáveis do jogo
let numeroSecreto;
let tentativasRestantes;
let historicoChutes = [];
const MAX_TENTATIVAS = 5;

// Elementos DOM
const inputPalpite = document.getElementById('palpite');
const btnChutar = document.getElementById('btnChutar');
const btnReiniciar = document.getElementById('btnReiniciar');
const mensagemDiv = document.getElementById('mensagem');
const tentativasSpan = document.getElementById('tentativas');
const historicoDiv = document.getElementById('historico');

// Inicializar o jogo
function iniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = MAX_TENTATIVAS;
    historicoChutes = [];
    
    // Limpar interface
    inputPalpite.value = '';
    inputPalpite.disabled = false;
    btnChutar.disabled = false;
    btnReiniciar.style.display = 'none';
    mensagemDiv.textContent = '';
    mensagemDiv.className = 'mensagem';
    tentativasSpan.textContent = tentativasRestantes;
    historicoDiv.innerHTML = '';
    
    inputPalpite.focus();
    
    console.log('Número secreto (para teste):', numeroSecreto);
}

// Verificar palpite
function verificarPalpite() {
    const palpite = parseInt(inputPalpite.value);
    
    // Validar entrada
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mostrarMensagem('Por favor, digite um número entre 1 e 100!', 'erro');
        return;
    }
    
    // Adicionar ao histórico
    historicoChutes.push(palpite);
    tentativasRestantes--;
    tentativasSpan.textContent = tentativasRestantes;
    
    // Verificar se acertou
    if (palpite === numeroSecreto) {
        jogoVencido(palpite);
        return;
    }
    
    // Verificar se acabaram as tentativas
    if (tentativasRestantes === 0) {
        jogoPerdido();
        return;
    }
    
    // Dar dicas
    if (palpite > numeroSecreto) {
        mostrarMensagem(`📉 O número ${palpite} é MAIOR que o número secreto!`, 'dica');
    } else {
        mostrarMensagem(`📈 O número ${palpite} é MENOR que o número secreto!`, 'dica');
    }
    
    atualizarHistorico();
    inputPalpite.value = '';
    inputPalpite.focus();
}

// Jogo vencido
function jogoVencido(palpite) {
    const tentativasUsadas = MAX_TENTATIVAS - tentativasRestantes;
    mostrarMensagem(`🎉 Parabéns! Você acertou o número ${palpite} em ${tentativasUsadas} tentativa(s)!`, 'sucesso');
    finalizarJogo();
}

// Jogo perdido
function jogoPerdido() {
    mostrarMensagem(`😢 Que pena! Suas tentativas acabaram. O número secreto era ${numeroSecreto}.`, 'erro');
    finalizarJogo();
}

// Finalizar jogo
function finalizarJogo() {
    inputPalpite.disabled = true;
    btnChutar.disabled = true;
    btnReiniciar.style.display = 'block';
    atualizarHistorico();
}

// Mostrar mensagem
function mostrarMensagem(texto, tipo) {
    mensagemDiv.textContent = texto;
    mensagemDiv.className = `mensagem ${tipo}`;
}

// Atualizar histórico
function atualizarHistorico() {
    if (historicoChutes.length === 0) {
        historicoDiv.innerHTML = '';
        return;
    }
    
    let html = '<h3>Histórico de Chutes:</h3>';
    historicoChutes.forEach((chute, index) => {
        let icone = '';
        if (chute === numeroSecreto) {
            icone = '✅';
        } else if (chute > numeroSecreto) {
            icone = '⬇️';
        } else {
            icone = '⬆️';
        }
        html += `<div class="historico-item">${icone} Tentativa ${index + 1}: ${chute}</div>`;
    });
    
    historicoDiv.innerHTML = html;
}

// Event Listeners
btnChutar.addEventListener('click', verificarPalpite);
btnReiniciar.addEventListener('click', iniciarJogo);

// Permitir pressionar Enter para chutar
inputPalpite.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        verificarPalpite();
    }
});

// Iniciar o jogo quando a página carregar
iniciarJogo();
