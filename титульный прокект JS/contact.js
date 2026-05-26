
setInterval(() => {
  const dt = document.getElementById("datetime");
  if (dt) dt.textContent = new Date().toLocaleString("ru-RU");
}, 1000);


const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Пожалуйста, заполните все поля.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Введите корректный email.");
      return;
    }

    alert("Спасибо за ваше сообщение, " + name + "!");
    form.reset();
    form.classList.add("sent");
setTimeout(() => form.classList.remove("sent"), 1000);
  });
}
