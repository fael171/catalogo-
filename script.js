document.getElementById("buscar").addEventListener("click", () => {
  const nomeDigitado = document.getElementById("filme").value.trim().toLowerCase();
  const resultado = document.getElementById("resultado");

  if (!nomeDigitado) {
    resultado.innerHTML = "<p>Digite o nome de um filme.</p>";
    return;
  }

  resultado.innerHTML = "<p>Buscando...</p>";

  fetch("https://ghibliapi.vercel.app/films")
    .then(res => res.json())
    .then(data => {
      // Procura o filme com título exato (case-insensitive)
      const filme = data.find(f => f.title.toLowerCase() === nomeDigitado);

      if (!filme) {
        resultado.innerHTML = "<p> Filme não encontrado.</p>";
        return;
      }

      resultado.innerHTML = `
        <h2>${filme.title}</h2>
        <p><strong>Diretor:</strong> ${filme.director}</p>
        <p><strong>Lançamento:</strong> ${filme.release_date}</p>
        <p><strong>Descrição:</strong></p>
        <p>${filme.description}</p>
      `;
    })
    .catch(error => {
      resultado.innerHTML = `<p>Erro ao buscar dados: ${error.message}</p>`;
    });
});
