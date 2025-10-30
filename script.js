const startScreen = document.getElementById('start-screen');
const gameContainer = document.getElementById('game-container');
const gameBoard = document.getElementById('game-board');
const startBtn = document.getElementById('start-btn');
const playBtn = document.getElementById('play-btn');
const homeBtn = document.getElementById('home-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const bgMusic = document.getElementById('bgMusic');
const flipSound = document.getElementById('flipSound');
const matchSound = document.getElementById('matchSound');
const mismatchSound = document.getElementById('mismatchSound');
const winSound = document.getElementById('winSound');
const musicBtn = document.getElementById('music-btn');
const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');
const winPopup = document.getElementById('win-popup');
const finalScoreEl = document.getElementById('final-score');
const ratingStars = document.querySelectorAll('.star');
const thanksMsg = document.getElementById('thanks-msg');
const welcomePlayer = document.getElementById('welcome-player');

let playerName = '';
let timer, time = 0, score = 0, flippedCards = [], matchedCount = 0;
let musicPlaying = true;

startBtn.addEventListener('click', () => {
  playerName = document.getElementById('player-name').value.trim();
  if (!playerName) return alert("Please enter your name!");
  startScreen.classList.add('hidden');
  gameContainer.classList.remove('hidden');
  welcomePlayer.textContent = `Welcome, ${playerName}!`;
  bgMusic.play();
});

musicBtn.addEventListener('click', () => {
  musicPlaying = !musicPlaying;
  if (musicPlaying) {
    bgMusic.play();
    musicBtn.textContent = "🔊 Music On";
  } else {
    bgMusic.pause();
    musicBtn.textContent = "🔇 Music Off";
  }
});

playBtn.addEventListener('click', startGame);

function startGame() {
  const level = document.getElementById('level').value;
  gameBoard.className = `grid ${level}`;
  gameBoard.innerHTML = '';
  flippedCards = [];
  matchedCount = 0;
  score = 0;
  time = 0;
  scoreEl.textContent = score;
  timerEl.textContent = time;
  clearInterval(timer);
  timer = setInterval(() => timerEl.textContent = ++time, 1000);

  const icons = ['🍎','🍌','🍇','🍒','🍓','🥝','🍍','🍉','🍋','🥥','🍑','🍈','🥕','🍅','🥦','🌽','🍆','🍔'];
  let totalCards = level === 'easy' ? 16 : level === 'medium' ? 24 : 36;
  const chosen = icons.sort(() => 0.5 - Math.random()).slice(0, totalCards / 2);
  const deck = [...chosen, ...chosen].sort(() => 0.5 - Math.random());

  deck.forEach(icon => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.textContent = icon;
    card.addEventListener('click', () => flipCard(card));
    gameBoard.appendChild(card);
  });
}

function flipCard(card) {
  if (card.classList.contains('flipped') || flippedCards.length === 2) return;
  card.classList.add('flipped');
  flipSound.play();
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    const [a, b] = flippedCards;
    if (a.textContent === b.textContent) {
      matchSound.play();
      score += 10;
      matchedCount += 2;
      scoreEl.textContent = score;
      flippedCards = [];
      if (matchedCount === gameBoard.children.length) setTimeout(showWinPopup, 500);
    } else {
      mismatchSound.play();
      a.classList.add('mismatch');
      b.classList.add('mismatch');
      setTimeout(() => {
        a.classList.remove('flipped', 'mismatch');
        b.classList.remove('flipped', 'mismatch');
        flippedCards = [];
      }, 800);
    }
  }
}

function showWinPopup() {
  clearInterval(timer);
  bgMusic.pause();
  winSound.play();
  gameBoard.classList.add('hidden');
  finalScoreEl.textContent = `Your Score: ${score} | Time: ${time} sec`;
  winPopup.classList.remove('hidden');
}

playAgainBtn.addEventListener('click', () => {
  winPopup.classList.add('hidden');
  gameBoard.classList.remove('hidden');
  startGame();
  if (musicPlaying) bgMusic.play();
});

homeBtn.addEventListener('click', () => {
  winPopup.classList.add('hidden');
  gameContainer.classList.add('hidden');
  startScreen.classList.remove('hidden');
  bgMusic.pause();
  bgMusic.currentTime = 0;
  musicPlaying = false;
  musicBtn.textContent = "🔇 Music Off";
});

ratingStars.forEach(star => {
  star.addEventListener('click', () => {
    ratingStars.forEach(s => s.classList.remove('selected'));
    star.classList.add('selected');
    thanksMsg.classList.remove('hidden');
  });
});
