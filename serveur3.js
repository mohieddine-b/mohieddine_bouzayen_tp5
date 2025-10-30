const http = require('http');
const fs = require('fs');
const PORT = 8080;

const server = http.createServer((req, res) => {
  fs.readFile('message.txt', 'utf8', (err, data) => {
    res.writeHead(200, { "Content-Type": "text/html" });

    if (err) {
      res.end("<h1>Erreur</h1><p>Impossible de lire le fichier.</p>");
    } else {
      res.end(`
        <html>
          <head><title>Serveur Node.js</title></head>
          <body>
            <h1>Contenu du fichier :</h1>
            <p>${data}</p>
            <footer><i>Serveur Node.js</i></footer>
          </body>
        </html>
      `);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Serveur HTML prêt sur http://localhost:${PORT}`);
});
