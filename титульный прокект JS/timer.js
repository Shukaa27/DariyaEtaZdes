
setInterval(() => {
  const now = new Date();
  const dt = document.getElementById("datetime");
  if (dt) dt.textContent = now.toLocaleString("ru-RU");
}, 1000);


let timerInterval;
let timeLeft = 0;

function startTimer() {
  const workTime = parseInt(document.getElementById("workTime").value) * 60;
  const breakTime = parseInt(document.getElementById("breakTime").value) * 60;
  timeLeft = workTime;
  updateTimerDisplay();
  const timerEl = document.getElementById("timer");
timerEl.classList.remove("tick");
void timerEl.offsetWidth;
timerEl.classList.add("tick");


  timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      alert("Время вышло.");
      timeLeft = breakTime;
      timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
          clearInterval(timerInterval);
          alert("Время закончилось, иди на работу.");
        }
      }, 1000);
    }
    updateTimerDisplay();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
}

function resetTimer() {
  clearInterval(timerInterval);
  timeLeft = parseInt(document.getElementById("workTime").value) * 60;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");
  document.getElementById("timer").textContent = `${minutes}:${seconds}`;
}


const tips = [
  "Использовать матрицу Эйзенхауэра.",
  "Подготовка с вечера.",
  "Мелкие задачи.",
  "Деление большой задачи."
];

document.addEventListener("DOMContentLoaded", () => {
  const tipsContainer = document.getElementById("tips");
  tipsContainer.innerHTML = tips.map(t => `<p>${t}</p>`).join("");
});