var express = require('express');
var router = express.Router();
var data = require('../data/data');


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

/* GET formulario de alta. */
router.get('/games/new', function (req, res, next) {
  res.render('new');
});

router.post('/games', function(req,res,next){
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
router.get('/admin', function (req, res, next) {
  const games = data.getGames();
  res.render('admin', { games });
});

/* POST borrado */
router.post("/juegos/borrar",function(req,res,next){
  console.log(req.body.id);
  data.deleteGameById(req.body.id);
  res.redirect("/admin");
});


module.exports = router;

