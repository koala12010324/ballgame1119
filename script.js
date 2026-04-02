const timeDisplay = document.getElementById('time');
const scoreDisplay = document.getElementById('score');
const gameBoard = document.getElementById('game-board');
const target = document.getElementById('target');
const overlay = document.getElementById('overlay');
const startBtn = document.getElementById('start-btn');
const finalMessage = document.getElementById('final-message');
const finalScoreText = document.getElementById('final-score-text');

const animals = ['🐨', '🦫', '🦆', '🦁', '🕊️', '🐼', '🐒'];

let score = 0;
let timeLeft = 10;
let timerInterval;
let targetTimeout;
let isPlaying = false;

function getRandomNumber(min, max) {
    return Math.random() * (max - min) + min;
}

function startGame() {
    score = 0;
    timeLeft = 10;
    isPlaying = true;
    
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    overlay.classList.add('hidden');
    
    spawnTarget();

    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function spawnTarget() {
    if (!isPlaying) return;

    const size = getRandomNumber(30, 80);
    const maxX = 600 - size;
    const maxY = 400 - size;
    const x = getRandomNumber(0, maxX);
    const y = getRandomNumber(0, maxY);
    
    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];

    target.style.width = `${size}px`;
    target.style.height = `${size}px`;
    target.style.left = `${x}px`;
    target.style.top = `${y}px`;
    target.style.fontSize = `${size * 0.7}px`;
    target.textContent = randomAnimal;
    
    target.style.display = 'flex';
}

function handleTargetClick() {
    if (!isPlaying) return;

    score++;
    scoreDisplay.textContent = score;
    target.style.display = 'none';

    clearTimeout(targetTimeout);

    const delay = getRandomNumber(200, 800);
    targetTimeout = setTimeout(spawnTarget, delay);
}

function endGame() {
    isPlaying = false;
    clearInterval(timerInterval);
    clearTimeout(targetTimeout);
    
    target.style.display = 'none';
    
    finalMessage.textContent = "게임 오버!";
    finalScoreText.textContent = `최종 점수: ${score}점`;
    startBtn.textContent = "다시 시작하기";
    overlay.classList.remove('hidden');
}

startBtn.addEventListener('click', startGame);
target.addEventListener('click', handleTargetClick);