document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("actionBtn");
  const status = document.getElementById("statusText");

  if (!btn || !status) return;

  btn.addEventListener("click", () => {
    status.textContent = "¡Interactividad funcionando desde script.js!";
  });
});