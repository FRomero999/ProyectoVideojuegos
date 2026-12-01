var express = require('express');
var router = express.Router();
var data = require('../data/data');
var Auth = require('../middleware/auth');


/* GET home page. */
router.get('/', function(req, res, next) {
  const games = data.getGames();
  res.render('index', { games });
});

/* GET game page. */
router.get('/game/:id', function(req, res, next) {
  const id = req.params.id;
  const game = data.getGameById(id);
  if(game){
    res.render('game', { game });
  } else{
    res.render('error',{ message: "Ese juego no existe", error:{status:"404",stack:""} });
  }
});

/* GET login */
router.get('/login', function (req, res, next) {
  res.render('login');
});

/* POST login */
router.post('/login', function (req, res, next) {
  if (data.validateUser(req.body.user, req.body.pass)) {
    req.session.logged = true;
    res.redirect('/admin');
  } else {
    res.render('login', { errores: ['User not found'] });
  }
});

/* GET logout */
router.get('/logout', function (req, res, next) {
  req.session.destroy(function () {
    res.redirect('/');
  });
});

/* GET formulario de alta. */
router.get('/games/new', Auth, function (req, res, next) {
  res.render('new');
});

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

/* GET admin */
router.get('/admin', Auth, function (req, res, next) {
  const games = data.getGames();
  const categories = data.getCategories();
  res.render('admin', { games, categories });
});

/* POST borrado */
router.post("/juegos/borrar", Auth, function(req,res,next){
  console.log(req.body.id);
  data.deleteGameById(req.body.id);
  res.redirect("/admin");
});


module.exports = router;

