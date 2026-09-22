const http = require("http");

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Home page");
  } else if (url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("About page");
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end('<h1>404 - Page not found</h1><a href="/">Return to Home page</a>');
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
