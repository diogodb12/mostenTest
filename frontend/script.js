document.addEventListener("DOMContentLoaded", () => {
  const formCadastro = document.getElementById("form-cadastro");
  const filmesContainer = document.getElementById("filmes-container");
  const totalGosteiSpan = document.getElementById("total-gostei");
  const totalNaoGosteiSpan = document.getElementById("total-nao-gostei");
  const totalVotosSpan = document.getElementById("total-votos");

  let filmes = [];
  let totalGostei = 0;
  let totalNaoGostei = 0;

  function renderizarFilmes() {
    filmesContainer.innerHTML = "";
    filmes.forEach((f, index) => {
      const div = document.createElement("div");
      div.innerHTML = `
        <img src="${f.imagem}" alt="Imagem do filme">
        <div>
            <h3>${f.titulo}</h3>
            <p><strong>Gênero:</strong> ${f.genero}</p>
            <p>${f.descricao || ""}</p>
            <div class="vote-buttons">
                <button class="gostei-button" data-index="${index}">Gostei</button>
                <button class="nao-gostei-button" data-index="${index}">Não Gostei</button>
            </div>
            <div class="individual-votes">
                <span>Gostei: <span id="gostei-${index}">${f.gostei}</span></span>
                <span>Não Gostei: <span id="nao-gostei-${index}">${f.naoGostei}</span></span>
            </div>
        </div>
      `;
      filmesContainer.appendChild(div);
    });

    document.querySelectorAll(".gostei-button").forEach(button => {
      button.addEventListener("click", (event) => {
        const index = event.target.dataset.index;
        filmes[index].gostei++;
        totalGostei++;
        atualizarContadores();
      });
    });

    document.querySelectorAll(".nao-gostei-button").forEach(button => {
      button.addEventListener("click", (event) => {
        const index = event.target.dataset.index;
        filmes[index].naoGostei++;
        totalNaoGostei++;
        atualizarContadores();
      });
    });
  }

  function atualizarContadores() {
    totalGosteiSpan.textContent = totalGostei;
    totalNaoGosteiSpan.textContent = totalNaoGostei;
    totalVotosSpan.textContent = totalGostei + totalNaoGostei;
    filmes.forEach((f, index) => {
      document.getElementById(`gostei-${index}`).textContent = f.gostei;
      document.getElementById(`nao-gostei-${index}`).textContent = f.naoGostei;
    });
  }

  formCadastro.addEventListener("submit", (e) => {
    e.preventDefault();
    const titulo = formCadastro.titulo.value;
    const genero = formCadastro.genero.value;
    const imagem = formCadastro.imagem.value;
    const descricao = formCadastro.descricao.value;

    const novoFilme = {
      titulo,
      genero,
      imagem,
      descricao,
      gostei: 0,
      naoGostei: 0,
    };

    filmes.push(novoFilme);
    formCadastro.reset();
    renderizarFilmes();
  });
});