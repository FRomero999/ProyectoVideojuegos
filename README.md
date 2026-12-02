# Ranking de Videojuegos

Aplicación web para mostrar un ranking de videojuegos e información de los mismos. Es un proyecto educativo para aprender a usar Express, EJS, HTML5, CSS3 y Javascript medio.

## Tecnologías

- HTML5
- CSS3 (maquetación con flexbox, sin grid)
- Vanilla Javascript (sin frameworks)
- Express
- Plantillas EJS

## Instalación

Clona el repositorio e instala las dependencias:

```bash
npm install
```

## Ejecución

Inicia el servidor en desarrollo:

```bash
npm start
```

La aplicación estará disponible en `http://localhost:3000`.

## Estructura del proyecto

```
ProyectoVideojuegos/
├── app.js              # Configuración de Express y middlewares globales
├── bin/www             # Punto de entrada que crea y arranca el servidor HTTP
├── routes/index.js     # Rutas de la aplicación
├── middleware/auth.js  # Middleware de autenticación
├── data/data.js        # Acceso a los datos (games.json)
├── data/games.json     # Datos de los videojuegos
├── views/              # Plantillas EJS
├── public/             # Archivos estáticos (CSS, JS, imágenes)
└── README.md
```

## Rutas principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Página principal con el ranking de juegos |
| GET | `/game/:id` | Detalle de un juego concreto |
| GET | `/login` | Formulario de inicio de sesión |
| POST | `/login` | Procesa el login y crea la sesión |
| GET | `/logout` | Cierra la sesión del usuario |
| GET | `/games/new` | Formulario para dar de alta un juego (requiere login) |
| POST | `/games` | Guarda un juego nuevo (requiere login) |
| GET | `/admin` | Panel de administración (requiere login) |
| POST | `/juegos/borrar` | Elimina un juego (requiere login) |

## Usuario de administrador

Por defecto las credenciales de administrador son:

- Usuario: `admin`
- Contraseña: `admin`

## Imágenes

Las imágenes de los juegos se obtienen desde `https://picsum.photos` cuando no se proporciona una propia.
