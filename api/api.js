// Importas el módulo 'http' usando sintaxis ES Modules
import http from 'http';
// Defines un pequeño array con usuarios de ejemplo
const usuarios = [
  {
    id: 1,
    nombre: 'Laura',
    apellidos: 'Royo Latorre',
    urlImagen: 'https://randomuser.me/api/portraits/women/1.jpg',
    fechaNacimiento: '1997-07-09',
    email: 'laura@gmail.com'
  },
  {
    id: 2,
    nombre: 'Ana',
    apellidos: 'Picazo Seral',
    urlImagen: 'https://randomuser.me/api/portraits/women/2.jpg',
    fechaNacimiento: '1998-01-04',
    email: 'ana@gmail.com'

  },
  {
    id: 3,
    nombre: 'Adrián',
    apellidos: 'Celestrín Corrales',
    urlImagen: 'https://randomuser.me/api/portraits/men/1.jpg',
    fechaNacimiento: '2002-10-19',
    email: 'adrian@gmail.com'
  },
  {
    id: 4,
    nombre: 'Marcos',
    apellidos: 'Villagómez Escaño',
    urlImagen: 'https://randomuser.me/api/portraits/men/2.jpg',
    fechaNacimiento: '2002-06-21',
    email: 'marcos@gmail.com'
  },
  {
    id: 5,
    nombre: 'Artem',
    apellidos: 'Zimin Litvak',
    urlImagen: 'https://randomuser.me/api/portraits/men/3.jpg',
    fechaNacimiento: '2007-10-27',
    email: 'artem@gmail.com'
  },
  {
    id: 6,
    nombre: 'Héctor',
    apellidos: 'Reyes Medina',
    urlImagen: 'https://randomuser.me/api/portraits/men/4.jpg',
    fechaNacimiento: '2004-08-21',
    email: 'hector@gmail.com'
  },
  {
    id: 7,
    nombre: 'Adrián',
    apellidos: 'Pueyo Bernardini',
    urlImagen: 'https://randomuser.me/api/portraits/men/5.jpg',
    fechaNacimiento: '1999-11-10',
    email: 'ad@gmail.com'
  },
  {
    id: 8,
    nombre: 'Manuel',
    apellidos: 'Loren Ferrer',
    urlImagen: 'https://randomuser.me/api/portraits/men/6.jpg',
    fechaNacimiento: '2006-10-17',
    email: 'manu@gmail.com'
  },
  {
    id: 9,
    nombre: 'Daniel',
    apellidos: 'Sánchez Bartolome',
    urlImagen: 'https://randomuser.me/api/portraits/men/7.jpg',
    fechaNacimiento: '1993-04-30',
    email: 'dani@gmail.com'
  },
  {
    id: 10,
    nombre: 'Adrián',
    apellidos: 'Rodríguez Machado',
    urlImagen: 'https://randomuser.me/api/portraits/men/8.jpg',
    fechaNacimiento: '2003-12-09',
    email: 'adr@gmail.com'
  }
];

// Crea el servidor HTTP con soporte básico para CORS
const server = http.createServer((req, res) => {
  // Permite las peticiones desde el frontend en el puerto 5173
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {

    const esNavegador =
      req.headers['sec-fetch-mode'] === 'navigate' ||
      req.headers.accept?.includes('text/html');

    if (esNavegador) {

      const html = `
        <!DOCTYPE html>
        <html lang="es">
        <head>
          <meta charset="UTF-8">
          <style>
            .imagen {
            width: 65px;
            height: 65px;
            vertical-align: middle;
            }
        </style>
        </head>
        <body>
          <pre>[
${usuarios.map((usuario, index) => `
  <div class="usuario">
    {
      <div class="propiedad"><span class="clave">"id"</span>: <span class="valor">${usuario.id}</span>,</div>
      <div class="propiedad"><span class="clave">"nombre"</span>: <span class="valor">"${usuario.nombre}"</span>,</div>
      <div class="propiedad"><span class="clave">"apellidos"</span>: <span class="valor">"${usuario.apellidos}"</span>,</div>
      <div class="propiedad"><span class="clave">"urlImagen"</span>: <img class="imagen" src="${usuario.urlImagen}" alt="Fotografía de ${usuario.nombre}">,</div>
      <div class="propiedad"><span class="clave">"fechaNacimiento"</span>: <span class="valor">"${usuario.fechaNacimiento}"</span>,</div>
      <div class="propiedad"><span class="clave">"email"</span>: <span class="valor">"${usuario.email}"</span></div>
    }
  </div>
`).join('')}
]</pre>
        </body>
        </html>
      `;

      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
      });

      return res.end(html);
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404);
    res.end('No encontrado');
  }
});

// El servidor escucha en el puerto 3000
server.listen(3000, () => {
  console.log('Servidor API muy sencillo en http://localhost:3000');
});