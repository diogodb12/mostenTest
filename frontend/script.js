document.addEventListener("DOMContentLoaded", () => {
  const formCadastro = document.getElementById("form-cadastro");
  const filmesContainer = document.getElementById("filmes-container");
  const totalGosteiSpan = document.getElementById("total-gostei");
  const totalNaoGosteiSpan = document.getElementById("total-nao-gostei");
  const totalVotosSpan = document.getElementById("total-votos");

  const API_URL = 'http://localhost:3000/filmes';


  const renderizarFilmes = async () => {
    try {
      const response = await fetch(API_URL);
      const filmes = await response.json();

      filmesContainer.innerHTML = "";
      let totalGostei = 0;
      let totalNaoGostei = 0;

      filmes.forEach(filme => {
        const div = document.createElement("div");
        div.innerHTML = `
          <img src="${filme.imagem}" alt="Imagem do filme">
          <h3>${filme.titulo}</h3>
          <p><strong>Gênero:</strong> ${filme.genero}</p>
          <p>${filme.descricao || ""}</p>
          <div class="vote-buttons">
              <button class="gostei-button" data-id="${filme.id}">Gostei</button>
              <button class="nao-gostei-button" data-id="${filme.id}">Não Gostei</button>
          </div>
          <div class="individual-votes">
              <span>Gostei: <span id="gostei-${filme.id}">${filme.gostei || 0}</span></span>
              <span>Não Gostei: <span id="nao-gostei-${filme.id}">${filme.naoGostei || 0}</span></span>
          </div>
        `;
        filmesContainer.appendChild(div);

        totalGostei += filme.gostei || 0;
        totalNaoGostei += filme.naoGostei || 0;
      });

      totalGosteiSpan.textContent = totalGostei;
      totalNaoGosteiSpan.textContent = totalNaoGostei;
      totalVotosSpan.textContent = totalGostei + totalNaoGostei;

      document.querySelectorAll(".gostei-button").forEach(button => {
        button.addEventListener("click", () => votar(button.dataset.id, "gostei"));
      });
      document.querySelectorAll(".nao-gostei-button").forEach(button => {
        button.addEventListener("click", () => votar(button.dataset.id, "naoGostei"));
      });
    } catch (error) {
      console.error("Erro ao carregar filmes:", error);
    }
  };

  const votar = async (id, tipoVoto) => {
    try {
      const response = await fetch(`${API_URL}/${id}`);
      const filme = await response.json();

      if (tipoVoto === "gostei") {
        filme.gostei = (filme.gostei || 0) + 1;
      } else {
        filme.naoGostei = (filme.naoGostei || 0) + 1;
      }

      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(filme),
      });

      renderizarFilmes();
      
    } catch (error) {
      console.error("Erro ao votar:", error);
    }
  };

  formCadastro.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const novoFilme = {
      titulo: formCadastro.titulo.value,
      genero: formCadastro.genero.value,
      imagem: formCadastro.imagem.value,
      descricao: formCadastro.descricao.value,
      gostei: 0,
      naoGostei: 0
    };

    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(novoFilme),
      });

      formCadastro.reset();
      renderizarFilmes(); // Chamado após o POST, garantindo que o filme foi salvo.
    } catch (error) {
      console.error("Erro ao cadastrar filme:", error);
    }
  });

  renderizarFilmes();
});