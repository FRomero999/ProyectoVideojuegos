/*
 * Módulo de acceso a datos.
 * Lee y escribe la información de los videojuegos almacenada en games.json
 * y gestiona la validación del usuario administrador.
 */

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname);

/*
 * Credenciales del administrador (usuario fijo para el entorno de aprendizaje).
 * En un proyecto real estas credenciales irían en una base de datos y hasheadas.
 */
const ADMIN = { user: 'admin', pass: 'admin' };

/**
 * Valida las credenciales del administrador.
 * Compara el usuario y la contraseña recibidos con los valores fijos de ADMIN.
 * @param {string} user Nombre de usuario
 * @param {string} pass Contraseña
 * @returns {boolean} true si las credenciales son correctas, false en caso contrario
 */
function validateUser(user, pass) {
  return user === ADMIN.user && pass === ADMIN.pass;
}

/**
 * Lee y devuelve el contenido completo de games.json.
 * @returns {Array} Array de objetos de juego
 */
function getGames() {
  const raw = fs.readFileSync(path.join(dataDir, 'games.json'), 'utf8');
  return JSON.parse(raw);
}

/**
 * Devuelve un único juego buscado por su id.
 * @param {string} id Identificador del juego
 * @returns {Object|undefined} Objeto del juego si se encuentra, undefined si no existe
 */
function getGameById(id) {
  return getGames().find(game => game.id === id);
}

/**
 * Elimina un juego de games.json por su id.
 * Lee el listado actual, filtra el juego con el id indicado y guarda el resultado.
 * @param {string} id Identificador del juego a eliminar
 */
function deleteGameById(id) {
  const games = getGames();
  let gamesAfter = games.filter( game => game.id != id )
  saveGames(gamesAfter)
}

/**
 * Guarda el array completo de juegos en el archivo games.json.
 * Sobrescribe el archivo con el JSON formateado (indentado con 2 espacios).
 * @param {Array} games Lista de juegos a persistir
 */
function saveGames(games) {
  fs.writeFileSync(path.join(dataDir, 'games.json'), JSON.stringify(games, null, 2) + '\n');
}

/**
 * Añade un juego nuevo al JSON y devuelve el juego creado.
 * Calcula el ranking automáticamente como el siguiente número tras el máximo existente.
 * @param {Object} datos Datos del formulario (id, categoria, title, description, metacritic, image)
 * @returns {Object} Juego guardado con ranking y ruta de imagen asignadas
 */
function saveGame(datos) {
  const games = getGames();
  const ranking = games.length
    ? Math.max(...games.map(juego => juego.ranking)) + 1
    : 1;

  const juego = {
    id: datos.id,
    ranking,
    categoria: datos.categoria,
    image: datos.image || `https://picsum.photos/seed/${datos.id}/400/500`,
    alt: `Cover art for ${datos.title}`,
    title: datos.title,
    description: datos.description || '',
    metacritic: Number(datos.metacritic)
  };

  games.push(juego);
  saveGames(games);
  return juego;
}


/**
 * Devuelve un Set con las categorías distintas de los juegos.
 * Útil para mostrar el filtro o listado de categorías en el panel de administración.
 * @returns {Set<string>} Conjunto de categorías únicas
 */
function getCategories() {
  return new Set(getGames().map(game => game.categoria));
}

/**
 * Devuelve los juegos con puntuación de metacritic superior a 90.
 * Útil para mostrar los "Top Games" (últimas novedades destacadas).
 * @returns {Array} Array de objetos de juego con metacritic > 90
 */
function getTopGames() {
  return getGames().filter(game => game.metacritic > 90);
}

/**
 * Devuelve los juegos de una categoría dada.
 * La comparación es insensible a mayúsculas/minúsculas.
 * @param {string} categoria Nombre de la categoría a filtrar
 * @returns {Array} Array de objetos de juego de esa categoría
 */
function getGamesByCategory(categoria) {
  return getGames().filter(game => game.categoria.toLowerCase() === categoria.toLowerCase());
}

module.exports = { getGames, saveGame, getGameById, deleteGameById, validateUser, getCategories, getTopGames, getGamesByCategory };
