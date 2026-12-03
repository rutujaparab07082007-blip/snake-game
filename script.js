const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const restartButton = document.querySelector('.btn-restart');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');

const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');

const blockHeight = 50;
const blockWidth = 50;

let highScore = localStorage.getItem('highScore') || 0;
let score = 0;
let time = '00-00';

highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};

const blocks = [];
let snake = [
    { x: 1, y: 3 }
];

let direction = 'down';

// Create Grid Blocks dynamically based on screen size
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
    let head = null;

    // Render Food
    blocks[`${food.x}-${food.y}`].classList.add('food');

    // Calculate next head position based on direction
    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y };
    } else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y };
    }

    // Wall Collision Logic
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId);
        clearInterval(timerIntervalId);

        modal.style.display = 'flex';
        startGameModal.style.display = 'none';
        gameOverModal.style.display = 'flex';
        return;
    }

    // Food Consume Logic
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };
        blocks[`${food.x}-${food.y}`].classList.add('food');

        snake.unshift(head);

        score += 10;
        scoreElement.innerText = score;

        if (score > highScore) {
            highScore = score;
            localStorage.setItem('highScore', highScore.toString());
            highScoreElement.innerText = highScore;
        }
    }

    // Clear previous snake position
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    // Move snake forward
    snake.unshift(head);
    snake.pop();

    // Render new snake position
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    });
}

function startTimer() {
    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split('-').map(Number);

        if (sec === 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        const formattedMin = min < 10 ? `0${min}` : min;
        const formattedSec = sec < 10 ? `0${sec}` : sec;

        time = `${formattedMin}-${formattedSec}`;
        timeElement.innerText = time;
    }, 1000);
}

// Start Game Button Listener
startButton.addEventListener('click', () => {
    modal.style.display = 'none';
    intervalId = setInterval(() => {
        render();
    }, 300);
    startTimer();
});

// Restart Game Logic
function restartGame() {
    blocks[`${food.x}-${food.y}`].classList.remove('food');
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    score = 0;
    time = '00-00';
    scoreElement.innerText = score;
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;

    modal.style.display = 'none';
    direction = 'down';
    snake = [{ x: 1, y: 3 }];
    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };

    intervalId = setInterval(() => {
        render();
    }, 300);
    startTimer();
}

restartButton.addEventListener('click', restartGame);

// Keyboard Arrow Controls
addEventListener('keydown', (event) => {

    console.log(event.key)
    if (event.key === 'ArrowUp') {
        direction = 'up';
    } else if (event.key === 'ArrowRight') {
        direction = 'right';
    } else if (event.key === 'ArrowLeft') {
        direction = 'left';
    } else if (event.key === 'ArrowDown') {
        direction = 'down';
    }
});