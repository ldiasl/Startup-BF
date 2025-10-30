// Animação de entrada suave
document.addEventListener("DOMContentLoaded", () => {
  const content = document.querySelector(".content");
  content.style.opacity = "0";
  setTimeout(() => {
    content.style.transition = "opacity 1s ease";
    content.style.opacity = "1";
  }, 300);
});

// Redirecionamento para o formulário
document.getElementById("avancarBtn").addEventListener("click", () => {
  window.location.href = "formulario.html";
});
