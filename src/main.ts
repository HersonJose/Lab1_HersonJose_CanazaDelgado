import { ApiResponse, Character } from './types';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

// Captura segura de elementos del DOM mapeados a TypeScript
const searchForm = document.getElementById('search-form') as HTMLFormElement;
const searchInput = document.getElementById('search-input') as HTMLInputElement;
const statusSelect = document.getElementById('status-select') as HTMLSelectElement;
const charactersGrid = document.getElementById('characters-grid') as HTMLElement;
const loadingMessage = document.getElementById('loading-message') as HTMLParagraphElement;
const errorMessage = document.getElementById('error-message') as HTMLParagraphElement;

// Función principal para consultar la API usando filtros dinámicos
async function searchCharacters(name: string, status: string): Promise<void> {
  try {
    // 1. Limpieza de interfaz antes de la nueva consulta
    charactersGrid.innerHTML = '';
    errorMessage.classList.add('hidden');
    loadingMessage.classList.remove('hidden');

    // 2. Construcción limpia de la URL de búsqueda utilizando URLSearchParams
    const url = new URL(BASE_URL);
    if (name) url.searchParams.append('name', name);
    if (status) url.searchParams.append('status', status);

    const response = await fetch(url.toString());

    // 3. Control de excepciones HTTP específicas
    if (response.status === 404) {
      throw new Error('No se encontraron personajes que coincidan con la búsqueda.');
    }

    if (!response.ok) {
      throw new Error('Error al conectar con el servidor del espacio-tiempo.');
    }

    const data: ApiResponse = await response.json();

    // 4. Renderizar si existen datos en la colección
    if (data.results && data.results.length > 0) {
      renderGrid(data.results);
    }
  } catch (error) {
    showError(error instanceof Error ? error.message : 'Ocurrió un colapso interdimensional');
  } finally {
    loadingMessage.classList.add('hidden');
  }
}

// Renderiza dinámicamente cada tarjeta recorriendo la colección
function renderGrid(characters: Character[]): void {
  characters.forEach((character) => {
    const card = document.createElement('article');
    card.className = 'character-card';

    // Mapeo dinámico de estilos de estado
    let statusClass = 'status-unknown';
    if (character.status === 'Alive') statusClass = 'status-alive';
    if (character.status === 'Dead') statusClass = 'status-dead';

    card.innerHTML = `
      <img src="${character.image}" alt="${character.name}" loading="lazy">
      <div class="card-info">
        <h3>${character.name}</h3>
        <span class="status-badge ${statusClass}">${character.status}</span>
        <p>🧬 Especie: <strong>${character.species}</strong></p>
        <p>👫 Género: <strong>${character.gender}</strong></p>
        <p>📍 Origen: <strong>${character.origin.name}</strong></p>
      </div>
    `;

    charactersGrid.appendChild(card);
  });
}

function showError(message: string): void {
  errorMessage.textContent = message;
  errorMessage.classList.remove('hidden');
}

// Escucha del evento submit del formulario
searchForm.addEventListener('submit', (e: Event) => {
  e.preventDefault();
  const name = searchInput.value.trim();
  const status = statusSelect.value;
  searchCharacters(name, status);
});

// Carga inicial automática al montar el proyecto
searchCharacters('', '');