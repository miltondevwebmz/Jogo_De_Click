

let score = 0;
let timeLeft = 10;
let timerInterval;
let highScore = localStorage.getItem('highScore') ? parseInt(localStorage.getItem('highScore')) : 0;
const botaoClique = document.getElementById('botao-clique');
const pontuacaoDisplay = document.getElementById('pontuacao');
const tempoDisplay = document.getElementById('tempo');
const botaoReiniciar = document.getElementById('botao-reiniciar');
const recordeDisplay = document.getElementById('recorde');
const seletorTempo = document.getElementById('tempo-jogo');

function atualizarRecordeDisplay() {
    recordeDisplay.textContent = `Recorde: ${highScore}`;
}

function iniciarJogo() {
    score = 0;
    timeLeft = parseInt(seletorTempo.value);
    pontuacaoDisplay.textContent = 'Pontuação: 0';
    tempoDisplay.textContent = `Tempo: ${timeLeft}s`;
    botaoClique.disabled = false;
    botaoReiniciar.style.display = 'none';
    atualizarRecordeDisplay();
    seletorTempo.disabled = true;
    timerInterval = setInterval(() => {
        timeLeft--;
        tempoDisplay.textContent = `Tempo: ${timeLeft}s`;
        if (timeLeft <= 0) {
            finalizarJogo();
        }
    }, 1000);
}

function finalizarJogo() {
    clearInterval(timerInterval);
    botaoClique.disabled = true;
    tempoDisplay.textContent = 'Tempo esgotado!';
    botaoReiniciar.style.display = 'inline-block';
    seletorTempo.disabled = false;
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
        atualizarRecordeDisplay();
    }
}

botaoClique.addEventListener('click', () => {
    score++;
    pontuacaoDisplay.textContent = `Pontuação: ${score}`;
    // Animação simples ao clicar
    botaoClique.style.transform = 'scale(1.1)';
    setTimeout(() => botaoClique.style.transform = 'scale(1)', 100);
});

botaoReiniciar.addEventListener('click', iniciarJogo);

window.onload = () => {
    atualizarRecordeDisplay();
    iniciarJogo();
};
