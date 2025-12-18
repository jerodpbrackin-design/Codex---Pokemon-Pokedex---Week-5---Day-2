const pokemonTable = document.getElementById("pokemonDataTable");
const resultsCard = document.getElementById("resultsCard");

async function getPokemon() {
  pokemonTable.innerHTML = "";

  const pokemonName = document
    .getElementById("pokemonName")
    .value
    .trim()
    .toLowerCase();

  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
    );

    if (!response.ok) throw new Error();

    const pokemonResult = await response.json();

    let movesHTML = "";
    for (let i = 0; i < 5 && i < pokemonResult.moves.length; i++) {
      movesHTML += `<div>${pokemonResult.moves[i].move.name}</div>`;
    }

    let statsHTML = "";
    for (let i = 0; i < pokemonResult.stats.length; i++) {
      statsHTML += `<div>${pokemonResult.stats[i].stat.name}: ${pokemonResult.stats[i].base_stat}</div>`;
    }

    pokemonTable.innerHTML = `
      <tr><th>Name</th><td>${pokemonResult.name}</td></tr>
      <tr><th>Height</th><td>${pokemonResult.height}</td></tr>
      <tr><th>Weight</th><td>${pokemonResult.weight}</td></tr>
      <tr><th>Base XP</th><td>${pokemonResult.base_experience}</td></tr>
      <tr>
        <th>Sprite</th>
        <td><img src="${pokemonResult.sprites.front_default}" alt="${pokemonResult.name}"></td>
      </tr>
      <tr><th>Moves</th><td>${movesHTML}</td></tr>
      <tr><th>Stats</th><td>${statsHTML}</td></tr>
    `;

    resultsCard.classList.remove("hidden");
  } catch {
    resultsCard.classList.add("hidden");
    pokemonTable.innerHTML = "";
  }
}
