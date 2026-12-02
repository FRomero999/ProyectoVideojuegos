var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');

var indexRouter = require('./routes/index');
var data = require('./data/data');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({
  secret: 'arcade-ledger-secret',
  resave: false,
  saveUninitialized: false
}));

/*
 * Cómo se inicia la sesión:
 * -------------------------
 * 1. express-session crea una sesión del lado del servidor para cada cliente.
 *    La cookie de sesión (connect.sid) se envía al navegador y se devuelve en
 *    cada petición subsiguiente, permitiendo identificar al usuario.
 * 2. 'secret' es la clave usada para firmar la cookie de sesión y evitar que
 *    sea manipulada desde el cliente.
 * 3. resave: false evita guardar la sesión en el servidor si no ha sido modificada.
 * 4. saveUninitialized: false evita crear sesiones para usuarios que no han
 *    iniciado sesión (ahorra recursos).
 *
 * La sesión se "inicia" realmente en la ruta POST /login (routes/index.js):
 * cuando las credenciales son correctas, se establece req.session.logged = true.
 * A partir de ese momento, la sesión se considera autenticada y el middleware
 * Auth permite el acceso a rutas protegidas.
 */

// Expone la sesión a las plantillas para mostrar login o logout
app.use(function (req, res, next) {
  res.locals.session = req.session;
  next();
});

// Expone las categorías disponibles a todas las plantillas (útil para el nav del header)
app.use(function (req, res, next) {
  res.locals.categories = data.getCategories();
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
