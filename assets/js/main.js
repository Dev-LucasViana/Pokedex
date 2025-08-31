const pokemonList = document.getElementById("pokemonList");
const loadMoreButton = document.getElementById("loadMoreButton");

const maxRecords = 151;
const limit = 10;
let offset = 0;

function convertPokemonToLi(pokemon) {
  return `
        <li class="pokemon ${pokemon.type}" data-id="${pokemon.number}">
            <span class="number">#${pokemon.number}</span>
            <span class="name">${pokemon.name}</span>

            <div class="detail">
                <ol class="types">
                    ${pokemon.types
                      .map((type) => `<li class="type ${type}">${type}</li>`)
                      .join("")}
                </ol>

                <img src="${pokemon.photo}" alt="${pokemon.name}">
            </div>
        </li>
    `;
}

function loadPokemonItens(offset, limit) {
  pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
    const newHtml = pokemons.map(convertPokemonToLi).join("");
    pokemonList.innerHTML += newHtml;
  });
}

loadPokemonItens(offset, limit);

loadMoreButton.addEventListener("click", () => {
  offset += limit;
  const qtdRecordsWithNexPage = offset + limit;

  if (qtdRecordsWithNexPage >= maxRecords) {
    const newLimit = maxRecords - offset;
    loadPokemonItens(offset, newLimit);

    loadMoreButton.parentElement.removeChild(loadMoreButton);
  } else {
    loadPokemonItens(offset, limit);
  }
});

const modal = document.getElementById("pokemonModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

function openModal(pokemonId) {
  fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)
    .then((res) => res.json())
    .then((data) => {
      modalBody.innerHTML = `
                <img src="${
                  data.sprites.other["official-artwork"].front_default
                }" alt="${data.name}">
                <h2>${data.name} (#${data.id})</h2>
                <p><strong>Height:</strong> ${data.height / 10} m</p>
                <p><strong>Weight:</strong> ${data.weight / 10} kg</p>
                <p><strong>Types:</strong> ${data.types
                  .map((t) => t.type.name)
                  .join(", ")}</p>
                <p><strong>Abilities:</strong> ${data.abilities
                  .map((a) => a.ability.name)
                  .join(", ")}</p>
                <h3>Base Stats</h3>
                <ul>
                    ${data.stats
                      .map((s) => `<li>${s.stat.name}: ${s.base_stat}</li>`)
                      .join("")}
                </ul>
            `;
      modal.style.display = "block";
    });
}

pokemonList.addEventListener("click", (event) => {
  const li = event.target.closest(".pokemon");
  if (!li) return;
  const id = li.getAttribute("data-id");
  openModal(id);
});

closeModal.onclick = () => (modal.style.display = "none");
window.onclick = (event) => {
  if (event.target == modal) modal.style.display = "none";
};
