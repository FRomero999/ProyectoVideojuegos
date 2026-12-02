/*
 * Middleware de autenticación.
 *
 * Su propósito es proteger las rutas que solo deben estar accesibles para
 * usuarios con sesión iniciada (por ejemplo, el panel de administración,
 * el formulario de alta de juegos y el borrado de juegos).
 *
 * ¿Cómo funciona la sesión?
 * --------------------------
 * 1. En app.js se configura express-session con una clave secreta. Esta sesión
 *    se almacena en el servidor y se identifica mediante una cookie (connect.sid)
 *    que el navegador envía en cada petición.
 * 2. Cuando el usuario se autentica correctamente en POST /login (routes/index.js),
 *    se establece req.session.logged = true. A partir de ese momento, la sesión
 *    está marcada como iniciada.
 * 3. Este middleware se coloca antes de las rutas protegidas. Comprueba si
 *    req.session existe y si req.session.logged es true.
 *    - Si la sesión está iniciada, llama a next() para continuar con la ruta.
 *    - Si no hay sesión iniciada, redirige al usuario a /login para que se autentique.
 *
 * Uso: router.get('/ruta-protegida', Auth, controlador);
 */
function Auth(req, res, next) {
  if (req.session && req.session.logged === true) {
    return next();
  }
  res.redirect('/login');
}

module.exports = Auth;
