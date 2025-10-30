document.addEventListener("DOMContentLoaded", () => {
  const paginaAtual = window.location.pathname.split("/").pop();

  // Se estiver na primeira página, zera a pontuação
  if (paginaAtual === "form1.html") {
    localStorage.setItem("pontos", 0);
    console.log("Pontuação zerada — início do questionário");
  }

  // Recupera a pontuação atual e armazena em variável
  window.totalPontos = Number(localStorage.getItem("pontos")) || 0;
  console.log("Pontuação inicial:", totalPontos);

  function adicionarPontos(valor) {
    totalPontos += valor; // soma local
    localStorage.setItem("pontos", totalPontos); // atualiza o armazenamento
    console.log("Pontuação atual:", totalPontos);

  }

  // Lista dos botões e seus valores
  const botoes = [
    { id: "btn1", valor: 10 },
    { id: "btn2", valor: 20 },
    { id: "btn3", valor: 30 },
    { id: "btn4", valor: 40 },
    { id: "btn5", valor: 50 }
  ];

  // Adiciona eventos de clique
  botoes.forEach(b => {
    const botao = document.getElementById(b.id);
    if (botao) {
      botao.addEventListener("click", () => adicionarPontos(b.valor));
    }
  });

  const botaoAvancar = document.getElementById("btnAvancar");
  if (botaoAvancar) {
    botaoAvancar.addEventListener("click", () => {
      direcionamento();
    });
  }
});

const botaoperfil = document.getElementById("perfil");
  if (botaoperfil) {
    botaoperfil.addEventListener("click", () => {
      if(totalPontos >= 50 && totalPontos < 80){
        window.location.href = "perfil/conservador/perfil-conservador.html";
      }
      else if(totalPontos >= 80 && totalPontos < 110)
      {
        window.location.href = "perfil/moderado/perfil-moderado.html";
      }
      else if(totalPontos >= 110 && totalPontos < 140)
      {
        window.location.href = "perfil/balanceado/perfil-balanceado.html";
      }
      else if (totalPontos >= 140 && totalPontos < 180)
      {
        window.location.href = "perfil/arrojado/perfil-arrojado.html";
      }
      else if (totalPontos >= 180 && totalPontos <=250)
      {
        window.location.href = "perfil/agressivo/perfil-agressivo.html";
      }
    });
  }

function direcionamento(){
        if(totalPontos >= 50 && totalPontos < 80){
        window.location.href = "../../perfil/conservador/perfil-conservador.html";
      }
      else if(totalPontos >= 80 && totalPontos < 110)
      {
        window.location.href = "../../perfil/moderado/perfil-moderado.html";
      }
      else if(totalPontos >= 110 && totalPontos < 140)
      {
        window.location.href = "../../perfil/balanceado/perfil-balanceado.html";
      }
      else if (totalPontos >= 140 && totalPontos < 180)
      {
        window.location.href = "../../perfil/arrojado/perfil-arrojado.html";
      }
      else if (totalPontos >= 180 && totalPontos <=250)
      {
        window.location.href = "../../perfil/agressivo/perfil-agressivo.html";
      }
}