🛸 Rick and Morty Character Finder

Aplicación web que permite buscar personajes de la serie Rick and Morty utilizando la API pública de Rick and Morty. Incluye búsqueda por nombre, paginación y detalle del personaje con información como estado, especie, género, origen y primera aparición.

🚀 Características

- Listado de personajes con imágenes y nombres.
- Buscador por nombre (ej. "Rick", "Morty").
- Paginación para navegar entre resultados.
- Vista de detalle con:
  - Imagen del personaje.
  - Estado (vivo, muerto, desconocido).
  - Especie y género.
  - Origen.
  - Primera aparición (episodio).
- Diseño responsive y estilos personalizables.

🛠️ Tecnologías utilizadas

- HTML5 + CSS3
- JavaScript (ES6+)
- Fetch API para consumir datos desde la API.
- Rick and Morty API: https://rickandmortyapi.com/

📂 Estructura del proyecto

📦 rick-and-morty-app
├── index.html
├── style.css
└── script.js

⚙️ Instalación y uso

1. Clona el repositorio:
   git clone https://github.com/tuusuario/rick-and-morty-app.git
   cd rick-and-morty-app

2. Abre el archivo index.html en tu navegador:
   - Doble clic en index.html
   - O usa un servidor local (ej. con VSCode Live Server)

🔑 Endpoints principales de la API

- Todos los personajes:
  https://rickandmortyapi.com/api/character

- Filtrar por nombre:
  https://rickandmortyapi.com/api/character/?name=rick

- Detalle de personaje:
  https://rickandmortyapi.com/api/character/1

✅ Mejoras futuras

- [ ] Implementar modo oscuro.
- [ ] Agregar favoritos con LocalStorage.
- [ ] Mejorar accesibilidad (teclado y ARIA labels).
- [ ] Añadir animaciones para transiciones.

📜 Licencia

Este proyecto está bajo la licencia MIT.
Puedes usarlo, modificarlo y distribuirlo libremente.
