const http = require("http");

const server = http.createServer((req, res) => {
  const { url, method } = req;

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`You made a ${method} request to ${url}`);
});

const PORT = 3000;

server.listen(PORT, "localhost", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
