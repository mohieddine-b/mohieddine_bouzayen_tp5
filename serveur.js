/*// Importation du module http
const http = require('http');
// Définition du port
const PORT = 3000;
// Création du serveur
const serveur = http.createServer((req, res) => { res.writeHead(200,
{ 'Content-Type': 'text/plain' });
res.end('Bonjour depuis mon serveur Node.js '); });
// Écoute sur le port défini
serveur.listen(PORT, () => { console.log(`Serveur en écoute sur
http://localhost:${PORT}`); });*/

const http = require('http');
const PORT = 3000;
// Création du serveur HTTP
const server = http.createServer((req, res) => {
  // En-tête de la réponse HTTP (200 = succès)
  res.writeHead(200, { "Content-Type": "text/plain" });

  // Corps de la réponse
  res.end("Hello depuis le serveur mis à jour.");
  // res.end() termine la réponse, sinon le navigateur attend indéfiniment
});

// Démarrage du serveur
server.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});
