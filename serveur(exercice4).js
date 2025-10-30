const http = require('http');
const PORT = 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Serveur mis à jour sans redémarrage manuel");
});

server.listen(PORT, () => {
  console.log(`Serveur actif sur http://localhost:${PORT}`);
});