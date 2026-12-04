const http = require("http");
const { URL } = require("url");
const querystring = require("querystring");

const server = http.createServer((req, res) => {
  const baseURL = `http://${req.headers.host}/`;
  const parsedUrl = new URL(req.url, baseURL);
  const params = Object.fromEntries(parsedUrl.searchParams);

  const queryObj = {
    name: "Vinicius",
    age: 24,
    interests: ["programming", "basket"],
  };

  const queryStr = querystring.stringify(queryObj);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify(
      { path: parsedUrl.pathname, params, exampleQueryStr: queryStr },
      null,
      2,
    ),
  );
});

const PORT = 3000;

server.listen(PORT, "localhost", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
