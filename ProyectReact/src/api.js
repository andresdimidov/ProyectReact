//Esta es la clase api.js donde se crea la api para que con el comando node ./src/api.js se inicie


// Importas el módulo 'http' usando sintaxis ES Modules
import http from 'http';

// Array con los ususarios 
const usuarios = [
  { id: 1,  nombre: 'Rodrigo Vladimir', apellidos: 'Alcantara Gutierrez',  urlImagen: '/src/assets/Foto.jpg', fechaNacimiento: '2002-03-12', email: 'rodrigovladimiralcantara@cpilosenlaces.com' },
  { id: 2,  nombre: 'Evis',             apellidos: 'Amponsah Omane',       urlImagen: '/src/assets/Foto2.jpg', fechaNacimiento: '2001-07-25', email: 'evisamponsah@cpilosenlaces.com' },
  { id: 3,  nombre: 'Zakaria',          apellidos: 'Bourahla Boudaoudi',   urlImagen: '/src/assets/Foto3.jpg', fechaNacimiento: '2003-01-08', email: 'zakariabourahla@cpilosenlaces.com' },
  { id: 4,  nombre: 'Daniel Ionut',     apellidos: 'Carindatoiu',          urlImagen: '/src/assets/Foto4.jpg', fechaNacimiento: '2002-11-19', email: 'danielionutcarindatoiu@cpilosenlaces.com' },
  { id: 5,  nombre: 'Cristian',         apellidos: 'Ceamanos',             urlImagen: '/src/assets/Foto5.jpg', fechaNacimiento: '2000-09-03', email: 'cristianceamanos@cpilosenlaces.com' },
  { id: 6,  nombre: 'Hector',           apellidos: 'De Pablo',             urlImagen: '/src/assets/Foto6.jpg', fechaNacimiento: '1985-04-21', email: 'hectordepablo@cpilosenlaces.com' },
  { id: 7,  nombre: 'Andrés',           apellidos: 'Dimidov Argente',      urlImagen: '/src/assets/Foto7.jpg', fechaNacimiento: '2003-05-30', email: 'andresdimidov@cpilosenlaces.com' },
  { id: 8,  nombre: 'Abderrahman',      apellidos: 'Labiod Toumi',         urlImagen: '/src/assets/Foto8.jpg', fechaNacimiento: '2002-02-14', email: 'abderrahmanlabiod@cpilosenlaces.com' },
  { id: 9,  nombre: 'Gonzalo',          apellidos: 'Lázaro Rodrigo',       urlImagen: '/src/assets/Foto9.jpg', fechaNacimiento: '2001-12-05', email: 'gonzalolazaro@cpilosenlaces.com' },
  { id: 10, nombre: 'Noelia',           apellidos: 'Orleans López',        urlImagen: '/src/assets/FotoChica.png', fechaNacimiento: '2002-08-17', email: 'noeliaorleans@cpilosenlaces.com' },
  { id: 11, nombre: 'Sergio',           apellidos: 'Ruiz-Peinado Romanos', urlImagen: '/src/assets/Foto10.jpg', fechaNacimiento: '2000-06-28', email: 'sergioruiz-peinado@cpilosenlaces.com' },
  { id: 12, nombre: 'Jorge',            apellidos: 'Ucendo Thomas',        urlImagen: '/src/assets/Foto11.jpg', fechaNacimiento: '2003-10-09', email: 'jorgeucendo@cpilosenlaces.com' },
  { id: 14, nombre: 'Maximo',           apellidos: 'Yuste Palacián',       urlImagen: '/src/assets/Foto12.jpg', fechaNacimiento: '2001-04-02', email: 'maximoyuste@cpilosenlaces.com' }
];

// Crea el servidor HTTP con soporte básico para CORS
const server = http.createServer((req, res) => {
  // Permite las peticiones desde el frontend en el puerto 5173
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {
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