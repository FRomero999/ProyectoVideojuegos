var express = require('express');
var router = express.Router();
var data = require('../data/data');
var Auth = require('../middleware/auth');

// ---------------------------------------------------------------
// Rutas públicas
// ---------------------------------------------------------------

/*
 * GET /
 * Página principal. Muestra el listado completo de videojuegos del ranking.
 */
router.get('/', function(req, res, next) {
  const games = data.getGames();
  res.render('index', { games });
});

/*
 * GET /top
 * Muestra los "Top Games": juegos con metacritic superior a 90.
 */
router.get('/top', function(req, res, next) {
  const topGames = data.getTopGames();
  res.render('top-list', { games: topGames });
});

/*
 * GET /categorias/:categoria
 * Muestra los juegos de una categoría concreta. Lee el nombre de la categoría
 * del path y la usa con data.getGamesByCategory().
 */
router.get('/categorias/:categoria', function(req, res, next) {
  const categoria = req.params.categoria;
  const juegos = data.getGamesByCategory(categoria);
  res.render('category', { games: juegos, categoria });
});

/*
 * GET /game/:id
 * Detalle de un juego concreto. Recibe el id por parámetro de ruta.
 * Si el juego no existe, renderiza la página de error 404.
 */
router.get('/game/:id', function(req, res, next) {
  const id = req.params.id;
  const game = data.getGameById(id);
  if(game){
    res.render('game', { game });
  } else{
    res.render('error',{ message: "Ese juego no existe", error:{status:"404",stack:""} });
  }
});

/*
 * GET /login
 * Muestra el formulario de inicio de sesión.
 */
router.get('/login', function (req, res, next) {
  res.render('login');
});

/*
 * POST /login
 * Procesa el inicio de sesión. Valida las credenciales contra el módulo de datos.
 * Si son correctas, marca la sesión como logueada y redirige al panel de administración.
 * Si fallan, vuelve a mostrar el formulario con un mensaje de error.
 */
router.post('/login', function (req, res, next) {
  if (data.validateUser(req.body.user, req.body.pass)) {
    req.session.logged = true;
    req.session.user={
      name:req.body.user,
      role:"admin"
    };
    
    res.redirect('/admin');
  } else {
    res.render('login', { errores: ['User not found'] });
  }
});

/*
 * GET /logout
 * Cierra la sesión del usuario destruyendo req.session y redirige a la página principal.
 */
router.get('/logout', function (req, res, next) {
  req.session.destroy(function () {
    res.redirect('/');
  });
});

/*
 * GET /games/new
 * Muestra el formulario para dar de alta un nuevo videojuego.
 * Está protegida por el middleware Auth: solo usuarios con sesión iniciada pueden acceder.
 */
router.get('/games/new', Auth, function (req, res, next) {
  res.render('new');
});

/*
 * POST /games
 * Guarda un nuevo videojuego en games.json. Valida título, puntuación Metacritic
 * y que el id no exista ya. Si hay errores, vuelve a mostrar el formulario.
 * Requiere sesión iniciada (middleware Auth).
 */
router.post('/games', Auth, function(req,res,next){
  console.log( req.body );
  const errores= [];

  if(req.body.title<2 || req.body.title>80){
    errores.push("Title must be >2 and <80")
  }
  if(req.body.metacritic<0 || req.body.metacritic>100){
    errores.push("Matecritic score not valid")
  }
  if( data.getGameById(req.body.id) ){
    errores.push("Id existed, try another")
  }

  console.log(errores);

  if(errores.length>0){
    res.render("new", { errores });
    return;
  }
  data.saveGame(req.body);
  res.redirect("/admin");
});

/*
 * GET /admin
 * Panel de administración. Muestra el listado de juegos y las categorías disponibles.
 * Requiere sesión iniciada (middleware Auth).
 */
router.get('/admin', Auth, function (req, res, next) {
  const games = data.getGames();
  const categories = data.getCategories();
  res.render('admin', { games, categories });
});

/*
 * POST /juegos/borrar
 * Elimina un juego por su id (enviado en el cuerpo de la petición) y redirige al panel de administración.
 * Requiere sesión iniciada (middleware Auth).
 */
router.post("/juegos/borrar", Auth, function(req,res,next){
  console.log(req.body.id);
  data.deleteGameById(req.body.id);
  res.redirect("/admin");
});


module.exports = router;

