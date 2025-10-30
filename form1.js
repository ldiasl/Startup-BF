let selectedOption = null;

document.querySelectorAll(".option").forEach(option => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
    option.classList.add("selected");
    selectedOption = option.getAttribute("data-score");
    document.getElementById("nextBtn").disabled = false;
  });
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (selectedOption) {
    localStorage.setItem("resposta1", selectedOption);
    window.location.href = "form2.html"; // próxima pergunta
  }
});
