document.addEventListener('DOMContentLoaded', () => {
  const gallery = document.getElementById('character-gallery');
  const detail = document.getElementById('character-detail');
  const searchInput = document.getElementById('search-input');
  const searchButton = document.getElementById('search-button');
  const prevButton = document.getElementById('prev-button');
  const nextButton = document.getElementById('next-button');

  let currentPage = 1;
  let totalPages = 1;
  let currentSearch = "";

  // Crear tarjeta de personaje
  function createCharacterCard(character) {
    const card = document.createElement('div');
    card.className = 'character-card';
    card.style.color = "white";
    card.style.textAlign = "center";

    card.innerHTML = `
      <img src="${character.image}" alt="${character.name}" style="border-radius:10px;">
      <h3>${character.name}</h3>
    `;

    card.addEventListener('click', () => showDetail(character));
    return card;
  }

  // Mostrar galería
  function displayCharacters(characters) {
    detail.innerHTML = "";
    gallery.innerHTML = "";
    characters.forEach(c => {
      const card = createCharacterCard(c);
      gallery.appendChild(card);
    });
  }

  // Mostrar detalle con info centrada y texto blanco
  function showDetail(character) {
    gallery.innerHTML = "";
    detail.innerHTML = "<p style='text-align:center; color:white;'>Cargando detalle...</p>";

    if (character.episode.length > 0) {
      fetch(character.episode[0])
        .then(res => res.json())
        .then(ep => {
          detail.innerHTML = `
            <div style="text-align:center; color:white; font-size:1.8em;">
              <img src="${character.image}" alt="${character.name}" style="max-width:200px; border-radius:10px;">
              <h2>${character.name}</h2>
              <p><b>Estado:</b> ${character.status}</p>
              <p><b>Especie:</b> ${character.species}</p>
              <p><b>Género:</b> ${character.gender}</p>
              <p><b>Origen:</b> ${character.origin.name}</p>
              <p><b>Primera aparición:</b> ${ep.name} (${ep.episode})</p>
              <button onclick="location.reload()" 
                style="padding:10px 15px; margin-top:10px; background-color:#9900ff; color:white; border:none; border-radius:5px; cursor:pointer;">
                Volver
              </button>
            </div>
          `;
        });
    } else {
      detail.innerHTML = `
        <div style="text-align:center; color:white;">
          <img src="${character.image}" alt="${character.name}" style="max-width:200px; border-radius:10px;">
          <h2>${character.name}</h2>
          <p><b>Estado:</b> ${character.status}</p>
          <p><b>Especie:</b> ${character.species}</p>
          <p><b>Género:</b> ${character.gender}</p>
          <p><b>Origen:</b> ${character.origin.name}</p>
          <p><b>Primera aparición:</b> No disponible</p>
          <button onclick="location.reload()" 
            style="padding:10px 15px; margin-top:10px; background-color:#27ae60; color:white; border:none; border-radius:5px; cursor:pointer;">
            Volver
          </button>
        </div>
      `;
    }
  }

  // Cargar personajes
  function loadCharacters(page = 1, name = "") {
    gallery.innerHTML = "<p style='text-align:center; color:white;'>Cargando...</p>";
    detail.innerHTML = "";

    let url = `https://rickandmortyapi.com/api/character?page=${page}`;
    if (name) {
      url = `https://rickandmortyapi.com/api/character/?page=${page}&name=${encodeURIComponent(name)}`;
    }

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error("No encontrado");
        return res.json();
      })
      .then(data => {
        totalPages = data.info.pages;
        currentPage = page;
        currentSearch = name;
        displayCharacters(data.results);
        updatePagination();
      })
      .catch(() => {
        gallery.innerHTML = "<p style='text-align:center; color:white;'>No se encontraron personajes.</p>";
      });
  }

  // Actualizar botones de paginación
  function updatePagination() {
    prevButton.disabled = currentPage <= 1;
    nextButton.disabled = currentPage >= totalPages;
  }

  // Eventos
  searchButton.addEventListener('click', () => {
    const name = searchInput.value.trim();
    loadCharacters(1, name);
  });

  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      searchButton.click();
    }
  });

  prevButton.addEventListener('click', () => {
    if (currentPage > 1) {
      loadCharacters(currentPage - 1, currentSearch);
    }
  });

  nextButton.addEventListener('click', () => {
    if (currentPage < totalPages) {
      loadCharacters(currentPage + 1, currentSearch);
    }
  });

  // Cargar inicial
  loadCharacters();
});
