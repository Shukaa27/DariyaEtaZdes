
setInterval(() => {
  const now = new Date();
  const dt = document.getElementById("datetime");
  if (dt) {
    dt.textContent = now.toLocaleString("ru-RU");
  }
}, 1000);