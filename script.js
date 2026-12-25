// Personalise the words and dates in index.html before sharing.
const music = document.getElementById('ourSong');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'Pause our song';
    } catch {
      musicLabel.textContent = 'Add your song first';
    }
  } else {
    music.pause();
    musicToggle.classList.remove('playing');
    musicToggle.setAttribute('aria-pressed', 'false');
    musicLabel.textContent = 'Play our song';
  }
});

document.querySelectorAll('.reason-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('open');
    card.setAttribute('aria-expanded', card.classList.contains('open'));
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

document.getElementById('surpriseButton').addEventListener('click', () => {
  const note = document.getElementById('hiddenSurprise');
  note.classList.toggle('show');
  document.getElementById('surpriseButton').innerHTML = note.classList.contains('show') ? 'Keep this close <span>♡</span>' : 'A little more? <span>♡</span>';
});

const gameArea = document.getElementById('gameArea');
const startGame = document.getElementById('startGame');
const scoreText = document.getElementById('score');
const statusText = document.getElementById('gameStatus');
const gameMessage = document.getElementById('gameMessage');
const reminders = [
  'You make my world a gentler place.',
  'I love doing ordinary things with you.',
  'You are my favourite hello.',
  'I am always on your team.',
  'I would choose you all over again.'
];
let score = 0, spawnTimer = null, gameActive = false;

function endGame(won) {
  gameActive = false;
  clearInterval(spawnTimer);
  gameArea.querySelectorAll('.falling-heart').forEach(h => h.remove());
  statusText.textContent = won ? 'Mission accomplished ♡' : 'Time for another try?';
  gameMessage.textContent = won
    ? 'You caught all five. The real prize is that I get to love you. ♡'
    : 'A heart got away, but my heart is still yours. Try again?';
  startGame.textContent = 'Play again';
}

function spawnHeart() {
  if (!gameActive) return;
  const heart = document.createElement('button');
  heart.className = 'falling-heart';
  heart.type = 'button';
  heart.textContent = '♥';
  heart.setAttribute('aria-label', 'Catch heart');
  heart.style.left = `${5 + Math.random() * 85}%`;
  heart.style.animationDuration = `${2.3 + Math.random() * 1.2}s`;
  heart.addEventListener('click', () => {
    if (!gameActive) return;
    heart.remove();
    score++;
    scoreText.textContent = `HEARTS CAUGHT: ${score} / 5`;
    gameMessage.textContent = reminders[score - 1] || 'One more reason to smile.';
    if (score >= 5) endGame(true);
  });
  heart.addEventListener('animationend', () => heart.remove());
  gameArea.appendChild(heart);
}

startGame.addEventListener('click', () => {
  clearInterval(spawnTimer);
  gameArea.querySelectorAll('.falling-heart').forEach(h => h.remove());
  score = 0;
  gameActive = true;
  scoreText.textContent = 'HEARTS CAUGHT: 0 / 5';
  statusText.textContent = 'Catch them before they float away';
  gameMessage.textContent = 'Here they come…';
  startGame.textContent = 'Game in progress';
  spawnHeart();
  spawnTimer = setInterval(spawnHeart, 850);
  setTimeout(() => { if (gameActive) endGame(false); }, 18000);
});
