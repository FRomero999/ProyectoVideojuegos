/* Data module: provides access to JSON data files for use in controllers */

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname);

/* Usuario administrador interno */
const ADMIN = { user: 'admin', pass: 'admin' };

/**
 * Valida las credenciales del administrador
 */
function validateUser(user, pass) {
  return user === ADMIN.user && pass === ADMIN.pass;
}

/**
 * Reads and returns the content of games.json
 * @returns {Array} Array of game objects
 */
function getGames() {
  const raw = fs.readFileSync(path.join(dataDir, 'games.json'), 'utf8');
  return JSON.parse(raw);
}

/**
 * Returns a single game by its id
 * @param {string} id Game identifier
 * @returns {Object|undefined} Matching game object
 */
function getGameById(id) {
  return getGames().find(game => game.id === id);
}

function deleteGameById(id) {
  const games = getGames();
  let gamesAfter = games.filter( game => game.id != id )
  saveGames(gamesAfter)
}

/**
 * Guarda el array completo de juegos en games.json
 * @param {Array} games Lista de juegos
 */
function saveGames(games) {
  fs.writeFileSync(path.join(dataDir, 'games.json'), JSON.stringify(games, null, 2) + '\n');
}

/**
 * Añade un juego nuevo al JSON y devuelve el juego creado
 * @param {Object} datos Datos del formulario
 * @returns {Object} Juego guardado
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
 * Devuelve un Set con las categorías distintas de los juegos
 * @returns {Set<string>} Categorías únicas
 */
function getCategories() {
  return new Set(getGames().map(game => game.categoria));
}


module.exports = { getGames, saveGame, getGameById, deleteGameById, validateUser, getCategories };
