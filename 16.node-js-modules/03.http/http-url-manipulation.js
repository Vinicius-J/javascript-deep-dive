const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({ pathname, query, fullUrl: req.url, parsedUrl }, null, 2),
  );
});

const PORT = 3000;
server.listen(PORT, "localhost", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
