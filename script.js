// Game State
let currentLevelIndex = 0;
let score = 0;
let timeLeft = 0;
let timerInterval;
let spawnInterval;
let gameActive = false;

// DOM Elements
const gameArea = document.getElementById('game-area');
const levelDisplay = document.getElementById('level-display');
const timeDisplay = document.getElementById('time-display');
const scoreDisplay = document.getElementById('score-display');
const targetDisplay = document.getElementById('target-display');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const gameOverTitle = document.getElementById('game-over-title');
const gameOverMessage = document.getElementById('game-over-message');

// Level Configuration (10 Levels)
const levels = [
    { target: 5, time: 10, spawnRate: 1000 },  // Level 1: Easy
    { target: 8, time: 12, spawnRate: 900 },   // Level 2
    { target: 12, time: 15, spawnRate: 850 },  // Level 3
    { target: 15, time: 15, spawnRate: 800 },  // Level 4
    { target: 20, time: 20, spawnRate: 750 },  // Level 5
    { target: 25, time: 20, spawnRate: 700 },  // Level 6
    { target: 30, time: 25, spawnRate: 650 },  // Level 7
    { target: 35, time: 25, spawnRate: 600 },  // Level 8
    { target: 40, time: 30, spawnRate: 550 },  // Level 9
    { target: 50, time: 35, spawnRate: 450 }   // Level 10: Insane
];

function startGame() {
    currentLevelIndex = 0;
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    startLevel();
}

function startLevel() {
    // Reset state for new level
    score = 0;
    const currentSettings = levels[currentLevelIndex];
    timeLeft = currentSettings.time;
    gameActive = true;
    
    // Update UI
    levelDisplay.textContent = currentLevelIndex + 1;
    timeDisplay.textContent = timeLeft;
    scoreDisplay.textContent = score;
    targetDisplay.textContent = currentSettings.target;
    
    // Clear any existing aliens
    gameArea.innerHTML = '';

    // Start Timer
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);

    // Start Spawning Aliens
    clearInterval(spawnInterval);
    spawnInterval = setInterval(spawnAlien, currentSettings.spawnRate);
}

function updateTimer() {
    if (!gameActive) return;
    
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
        endGame(false); // Time ran out
    }
}

function spawnAlien() {
    if (!gameActive) return;

    const alien = document.createElement('div');
    alien.classList.add('alien');
    
    // Random Position within game area (800x600 container)
    // Subtract 50px (alien size) to keep it inside borders
    const x = Math.floor(Math.random() * (750)); 
    const y = Math.floor(Math.random() * (500) + 50); // +50 to avoid HUD

    alien.style.left = x + 'px';
    alien.style.top = y + 'px';

    // Add click event to shoot alien
    alien.addEventListener('mousedown', () => shootAlien(alien));

    gameArea.appendChild(alien);

    // Remove alien automatically after 2 seconds to make it harder
    setTimeout(() => {
        if (alien.parentNode) {
            alien.remove();
        }
    }, 2000); 
}

function shootAlien(alien) {
    if (!gameActive) return;

    alien.remove();
    score++;
    scoreDisplay.textContent = score;

    const currentSettings = levels[currentLevelIndex];

    // Check Level Complete
    if (score >= currentSettings.target) {
        levelComplete();
    }
}

function levelComplete() {
    clearInterval(timerInterval);
    clearInterval(spawnInterval);
    
    if (currentLevelIndex + 1 >= levels.length) {
        endGame(true); // All levels finished
    } else {
        // Brief pause before next level
        gameActive = false;
        // Visual cue (optional)
        alert(`Level ${currentLevelIndex + 1} Complete! Get ready for the next one.`);
        currentLevelIndex++;
        startLevel();
    }
}

function endGame(victory) {
    gameActive = false;
    clearInterval(timerInterval);
    clearInterval(spawnInterval);
    gameArea.innerHTML = ''; // Clear board

    gameOverScreen.classList.remove('hidden');

    if (victory) {
        gameOverTitle.textContent = "CONGRATULATIONS!";
        gameOverTitle.style.color = "#00ff00";
        gameOverMessage.textContent = "You beat all 10 levels! You are the ultimate Alien Defender.";
    } else {
        gameOverTitle.textContent = "GAME OVER";
        gameOverTitle.style.color = "red";
        gameOverMessage.textContent = `You failed at Level ${currentLevelIndex + 1}. You needed ${levels[currentLevelIndex].target} points.`;
    }
}