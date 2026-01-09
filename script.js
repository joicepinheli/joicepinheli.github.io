// Alternância de idioma
const btnPT = document.getElementById("btn-pt");
const btnEN = document.getElementById("btn-en");

function trocarIdioma(lang) {
  document.querySelectorAll(".lang-pt").forEach(el => {
    el.style.display = (lang === "pt") ? "" : "none";
  });
  document.querySelectorAll(".lang-en").forEach(el => {
    el.style.display = (lang === "en") ? "" : "none";
  });

  btnPT.classList.toggle("ativo", lang === "pt");
  btnEN.classList.toggle("ativo", lang === "en");
}

btnPT.addEventListener("click", () => trocarIdioma("pt"));
btnEN.addEventListener("click", () => trocarIdioma("en"));

// Carregar projetos do GitHub
async function carregarProjetos() {
  try {
    const resposta = await fetch("https://api.github.com/users/joicepinheli/repos");
    const repos = await resposta.json();

    const container = document.querySelector(".lista-projetos");
    container.innerHTML = "";

    repos
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 6)
      .forEach(repo => {
        const card = document.createElement("div");
        card.className = "projeto-card";
        card.innerHTML = `
          <h3><a href="${repo.html_url}" target="_blank">${repo.name}</a></h3>
          <p class="lang-pt">${repo.description || "Sem descrição disponível"}</p>
          <p class="lang-en" style="display:none;">${repo.description || "No description available"}</p>
        `;
        container.appendChild(card);
      });
  } catch (erro) {
    console.error("Erro ao carregar projetos:", erro);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  carregarProjetos();
  trocarIdioma("pt"); // idioma padrão
});