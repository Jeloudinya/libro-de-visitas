const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware para formularios
app.use(express.urlencoded({ extended: true }));

// Middleware para archivos estáticos
app.use(express.static('public'));

// Ruta GET /
app.get('/', (req, res) => {

    // Leer archivo JSON
    const data = fs.readFileSync('mensajes.json', 'utf-8');
    const mensajes = JSON.parse(data);

    // Generar HTML dinámico
    let listaMensajes = mensajes.map(m =>
        `<div style="border:1px solid #ccc; padding:10px; margin:10px 0;">
            <strong>${m.usuario}</strong>
            <p>${m.mensaje}</p>
        </div>`
    ).join('');

    const html = `
        <html>
        <head>
            <title>Libro de Visitas</title>
        </head>
        <body>
            <h1>📖 Libro de Visitas</h1>

            <form method="POST" action="/nuevo-mensaje">
                <input type="text" name="usuario" placeholder="Tu nombre" required><br><br>
                <textarea name="mensaje" placeholder="Escribe tu mensaje" required></textarea><br><br>
                <button type="submit">Enviar</button>
            </form>

            <hr>
            <h2>Mensajes:</h2>
            ${listaMensajes}
        </body>
        </html>
    `;

    res.send(html);
});

// Ruta POST /nuevo-mensaje
app.post('/nuevo-mensaje', (req, res) => {

    const nuevoMensaje = {
        usuario: req.body.usuario,
        mensaje: req.body.mensaje
    };

    // Leer mensajes actuales
    const data = fs.readFileSync('mensajes.json', 'utf-8');
    const mensajes = JSON.parse(data);

    // Agregar nuevo mensaje
    mensajes.push(nuevoMensaje);

    // Guardar archivo actualizado
    fs.writeFileSync('mensajes.json', JSON.stringify(mensajes, null, 2));

    // Redirigir al inicio
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});