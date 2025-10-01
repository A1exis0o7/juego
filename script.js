// Animación del humano burlón
const showHumano = () => {
  if (humano) {
    humano.style.display = 'block';
    humano.style.bottom = '-120px';
    setTimeout(() => {
      humano.style.transition = 'bottom 0.7s cubic-bezier(.68,-0.55,.27,1.55)';
      humano.style.bottom = '0px';
      setTimeout(() => {
        humano.style.bottom = '-120px';
        setTimeout(() => {
          humano.style.display = 'none';
        }, 700);
      }, 1200);
    }, 100);
  }
};

const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('puntaje');
const startBtn = document.getElementById('empezar-btn');
const level2Btn = document.getElementById('nivel2-btn');
const humano = document.getElementById('humano');
let score = 0;
let gameActive = false;
let zombiInterval;
let moveInterval;

const randomPosition = () => {
  const x = Math.floor(Math.random() * (gameArea.offsetWidth - 100));
  return { x };
};

const getZombieY = () => {
  const min = Math.floor(gameArea.offsetHeight * 0.10);
  const max = Math.floor(gameArea.offsetHeight * 0.40);
  return gameArea.offsetHeight - (min + Math.floor(Math.random() * (max - min + 1)));
};

const createZombi = (move = false) => {
  const zombi = document.createElement('div');
  zombi.className = 'zombi';
  let pos = randomPosition();
  let y = getZombieY();
  zombi.style.left = `${pos.x}px`;
  zombi.style.top = `${y}px`;
  zombi.onclick = () => {
    if (gameActive) {
      score++;
      scoreDisplay.textContent = `Puntos: ${score}`;
      zombi.remove();
    }
  };
  gameArea.appendChild(zombi);
  if (move) {
    let moves = 0;
    moveInterval = setInterval(() => {
      if (!gameActive || moves > 4 || !zombi.parentNode) {
        clearInterval(moveInterval);
        return;
      }
      pos = randomPosition();
      y = getZombieY();
      zombi.style.left = `${pos.x}px`;
      zombi.style.top = `${y}px`;
      moves++;
    }, 400);
  }
    setTimeout(() => {
      if (gameActive && zombi.parentNode) zombi.remove();
      if (moveInterval) clearInterval(moveInterval);
    }, move ? 1100 : 900);
};

const startGame = () => {
  score = 0;
  scoreDisplay.textContent = 'Puntos: 0';
  document.getElementById('resultado').textContent = '';
  // Eliminar todos los zombies
  document.querySelectorAll('.zombi').forEach(z => z.remove());
  // Ocultar humano y sus mensajes
  if (humano) humano.style.display = 'none';
  const humanoImg = document.getElementById('humano-img');
  const humanoNormalImg = document.getElementById('humano-normal-img');
  const humanoMsg = document.getElementById('humano-msg');
  if (humanoImg) humanoImg.style.display = 'none';
  if (humanoNormalImg) humanoNormalImg.style.display = 'none';
  if (humanoMsg) humanoMsg.style.display = 'none';
  gameActive = true;
  startBtn.disabled = true;
  if (level2Btn) level2Btn.disabled = true;
  gameArea.style.background = "url('./img/fondo-nivel-1.png') center center / cover no-repeat";
  zombiInterval = setInterval(() => createZombi(), 1000);
  setTimeout(() => {
    clearInterval(zombiInterval);
    gameActive = false;
    startBtn.disabled = false;
    if (level2Btn) level2Btn.disabled = false;
    const resultado = document.getElementById('resultado');
    const humanoImg = document.getElementById('humano-img');
    const humanoNormalImg = document.getElementById('humano-normal-img');
    const humanoMsg = document.getElementById('humano-msg');
    if (score < 10) {
      if (humanoImg) humanoImg.style.display = 'inline-block';
      if (humanoNormalImg) humanoNormalImg.style.display = 'none';
      if (humanoMsg) {
        humanoMsg.style.display = 'inline-block';
        humanoMsg.textContent = 'Cerebros... cerebros...';
      }
      showHumano();
      resultado.textContent = `Ronda terminada: Puntos ${score} — te has infectado`;
    } else {
      if (humanoImg) humanoImg.style.display = 'none';
      if (humanoNormalImg) humanoNormalImg.style.display = 'inline-block';
      if (humanoMsg) {
        humanoMsg.style.display = 'inline-block';
        humanoMsg.textContent = '¡Felicidades!';
      }
      showHumano();
      resultado.textContent = `Ronda terminada: Puntos ${score} — ¡Felicidades! acabaste con ellos`;
    }
  }, 20000);
};

const startLevel2 = () => {
  score = 0;
  scoreDisplay.textContent = 'Puntos: 0';
  document.getElementById('resultado').textContent = '';
  // Eliminar todos los zombies
  document.querySelectorAll('.zombi').forEach(z => z.remove());
  // Ocultar humano y sus mensajes
  if (humano) humano.style.display = 'none';
  const humanoImg = document.getElementById('humano-img');
  const humanoNormalImg = document.getElementById('humano-normal-img');
  const humanoMsg = document.getElementById('humano-msg');
  if (humanoImg) humanoImg.style.display = 'none';
  if (humanoNormalImg) humanoNormalImg.style.display = 'none';
  if (humanoMsg) humanoMsg.style.display = 'none';
  gameActive = true;
  startBtn.disabled = true;
  level2Btn.disabled = true;
  gameArea.style.background = "url('./img/fondo-nivel-2.png') center center / cover no-repeat";
  zombiInterval = setInterval(() => createZombi(), 900);
  setTimeout(() => {
    clearInterval(zombiInterval);
    gameActive = false;
    startBtn.disabled = false;
    level2Btn.disabled = false;
    const resultado = document.getElementById('resultado');
    const humanoImg = document.getElementById('humano-img');
    const humanoNormalImg = document.getElementById('humano-normal-img');
    const humanoMsg = document.getElementById('humano-msg');
    if (score < 10) {
      if (humanoImg) humanoImg.style.display = 'inline-block';
      if (humanoNormalImg) humanoNormalImg.style.display = 'none';
      if (humanoMsg) {
        humanoMsg.style.display = 'inline-block';
        humanoMsg.textContent = 'Cerebros...';
      }
      showHumano();
      resultado.textContent = `Ronda terminada: Puntos ${score} — ¡te has infectado!`;
    } else {
      if (humanoImg) humanoImg.style.display = 'none';
      if (humanoNormalImg) humanoNormalImg.style.display = 'inline-block';
      if (humanoMsg) {
        humanoMsg.style.display = 'inline-block';
        humanoMsg.textContent = '¡Felicidades! acabaste con ellos';
      }
      showHumano();
      resultado.textContent = `Ronda terminada: Puntos ${score} — ¡Felicidades! acabaste con ellos`;
    }
  }, 15000);
};

startBtn.onclick = () => startGame();
if (level2Btn) level2Btn.onclick = () => startLevel2();
