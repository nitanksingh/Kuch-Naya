const fortunes = [
  `Your smile is currently responsible for at least one skipped heartbeat — somewhere, Nitank is the suspect 💗`,
  `A text you’ll get soon will make you blush — maybe from someone whose name starts with N 😉`,
  `The stars say: your laughter is Nitank’s favorite melody 🌙`,
  `Tonight, the universe might just whisper your name... and Nitank’s, in the same breath 💫`,
  `Someone’s coding something romantic for you right now. Hint: his name rhymes with ‘Titan’.`,
  `You might find yourself smiling randomly — that’s Nitank’s energy orbiting near you ✨`,
  `A certain boy is silently manifesting your happiness, one chat at a time 💞`,
  `When you read this, take it as a sign: give a kissi to someone named Nitank 💋💖`
];

const fortuneEl = document.getElementById('fortune');
const crystal = document.getElementById('crystal');
const reveal = document.getElementById('reveal');
const hearts = document.getElementById('hearts');
const bgMusic = document.getElementById('bgMusic');

let index = 0;

function randomFortune() {
  playMusic();
  spawnHearts();

  if (index < fortunes.length - 1) {
    fortuneEl.classList.remove("final-kissi");
    fortuneEl.textContent = fortunes[index];
    index++;
  } else {
    // Final "kissi" fortune
    fortuneEl.textContent = fortunes[fortunes.length - 1];
    fortuneEl.classList.add("final-kissi");
    sparkleExplosion();
    reveal.disabled = true;
    reveal.textContent = "💋 The End — sealed with a kiss 💋";
  }
}

function playMusic() {
  if (bgMusic.paused) {
    bgMusic.play().catch(() => {});
  }
}

function spawnHearts() {
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = ['💖','💘','💞','💕','💋'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 2 + 's';
    hearts.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }
}

function sparkleExplosion() {
  for (let i = 0; i < 50; i++) {
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    sparkle.style.position = 'absolute';
    sparkle.style.left = 50 + Math.random() * 40 - 20 + '%';
    sparkle.style.top = 50 + Math.random() * 40 - 20 + '%';
    sparkle.style.fontSize = Math.random() * 20 + 10 + 'px';
    sparkle.style.animation = 'fadeSparkle 1.5s ease forwards';
    sparkle.style.opacity = 0;
    sparkle.style.transition = 'opacity 0.3s';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1500);
  }
}

// Create sparkle animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeSparkle {
    0% {opacity:1;transform:scale(0.6);}
    100% {opacity:0;transform:scale(1.8);}
  }
`;
document.head.appendChild(style);

reveal.addEventListener('click', randomFortune);
crystal.addEventListener('click', randomFortune);
