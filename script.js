let timer = null;
let elapsed = 0;        // total milliseconds
let lapCount = 0;

const hrEl   = document.getElementById('hr');
const minEl  = document.getElementById('min');
const secEl  = document.getElementById('sec');
const msEl   = document.getElementById('ms');
const display = document.getElementById('display');
const lapList = document.getElementById('lapList');

// ── Helpers ──
function pad(n) {
  return String(n).padStart(2, '0');
}

function updateDisplay() {
  const totalMs  = elapsed;
  const hours    = Math.floor(totalMs / 3600000);
  const minutes  = Math.floor((totalMs % 3600000) / 60000);
  const seconds  = Math.floor((totalMs % 60000) / 1000);
  const centisec = Math.floor((totalMs % 1000) / 10);

  hrEl.textContent  = pad(hours);
  minEl.textContent = pad(minutes);
  secEl.textContent = pad(seconds);
  msEl.textContent  = pad(centisec);
}

function getTimeString() {
  return `${hrEl.textContent}:${minEl.textContent}:${secEl.textContent}.${msEl.textContent}`;
}

function startTimer() {
  if (timer) return;             
  const startTime = Date.now() - elapsed;
  display.classList.add('running');

  timer = setInterval(() => {
    elapsed = Date.now() - startTime;
    updateDisplay();
  }, 10);
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
  display.classList.remove('running');
}

function resetTimer() {
  stopTimer();
  elapsed = 0;
  lapCount = 0;
  updateDisplay();
  lapList.innerHTML = '';
}

function recordLap() {
  if (!timer) return;             
  lapCount++;
  const li = document.createElement('li');
  li.innerHTML = `<span>LAP ${pad(lapCount)}</span><span>${getTimeString()}</span>`;
  lapList.prepend(li);           
}

// ── Event Listeners ──
document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('stopBtn').addEventListener('click', stopTimer);
document.getElementById('resetBtn').addEventListener('click', resetTimer);
document.getElementById('lapBtn').addEventListener('click', recordLap);

