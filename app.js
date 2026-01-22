const container = document.getElementById("container");
const search = document.getElementById("search");
let characters = [];

/* =========================
   AUDIO (NOMBRE CORRECTO)
========================= */
const flipSound = new Audio("flip.mp3.mp3");
flipSound.volume = 1.0;

/* =========================
   CONSUMIR API
========================= */
fetch("https://rickandmortyapi.com/api/character")
  .then(res => res.json())
  .then(data => {
    characters = data.results;
    renderCards(characters);
  })
  .catch(() => {
    container.innerHTML = "<p>Error cargando la API</p>";
  });

/* =========================
   CREAR TARJETAS
========================= */
function renderCards(data) {
  container.innerHTML = "";

  data.forEach(char => {
    const card = document.createElement("div");

    /* CLASE PARA CONTORNO NEÓN */
    card.className = `card ${char.status.toLowerCase()}`;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">
          <h3>${char.name}</h3>
          <img src="${char.image}">
          <button class="btnFlip">Ver info</button>
        </div>

        <div class="card-back">
          <p>🧬 Especie: ${char.species}</p>
          <p>⚧ Género: ${char.gender}</p>
          <p>❤️ Estado: ${char.status}</p>
          <p>🌍 Origen: ${char.origin.name}</p>
          <button class="btnFlip">Volver</button>
        </div>
      </div>
    `;

    /* FLIP + SONIDO */
    card.querySelectorAll(".btnFlip").forEach(btn => {
      btn.addEventListener("click", () => {
        flipSound.currentTime = 0; // reinicia audio
        flipSound.play().catch(err => console.log(err));
        card.classList.toggle("flip");
      });
    });

    container.appendChild(card);
  });
}

/* =========================
   BUSCADOR
========================= */
search.addEventListener("input", () => {
  const value = search.value.toLowerCase();
  const filtered = characters.filter(c =>
    c.name.toLowerCase().includes(value)
  );
  renderCards(filtered);
});
