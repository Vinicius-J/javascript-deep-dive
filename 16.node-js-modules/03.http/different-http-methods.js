const http = require("http");
const { URL } = require("url");

let all = [
  { id: 1, task: "Learn HTTP Node.js", completed: false },
  { id: 2, task: "Build an API", completed: false },
];

const server = http.createServer((req, res) => {
  const { method, url } = req;
  const baseUrl = `http://${req.headers.host}/`;
  const parsedUrl = new URL(url, baseUrl);

  const pathname = parsedUrl.pathname;

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS",
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (method === "GET" && pathname === "/all") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(all));
  } else if (method === "POST" && pathname === "/all") {
    let body = "";

    req.on("data", (chunk) => {
      body += String(chunk);
    });

    req.on("end", () => {
      try {
        console.log(body);
        const newTodo = JSON.parse(body);
        newTodo.id = all.length > 0 ? Math.max(...all.map((t) => t.id)) + 1 : 1;

        all.push(newTodo);

        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(JSON.stringify(newTodo));
      } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  } else if (method === "PUT" && pathname.startsWith("/all/")) {
    const id = parseInt(pathname.split("/")[2]);

    let body = "";

    req.on("data", (chunk) => {
      body += String(chunk);
    });

    req.on("end", () => {
      try {
        const updatedTodo = JSON.parse(body);
        const index = all.findIndex((t) => t.id === id);

        if (index === -1) {
          res.writeHead(404, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Todo not found" }));
        } else {
          all[index] = { ...all[index], ...updatedTodo };

          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(all[index]));
        }
      } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  } else if (method === "DELETE" && pathname.startsWith("/all/")) {
    const id = parseInt(pathname.split("/")[2]);

    const index = all.findIndex((t) => t.id === id);

    if (index === -1) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Todo not found" }));
    } else {
      all = all.filter((t) => t.id !== id);

      res.writeHead(204);
      res.end();
    }
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not Found" }));
  }
});

const PORT = 3000;

server.listen(PORT, "localhost", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
