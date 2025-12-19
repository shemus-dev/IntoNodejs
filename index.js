console.log("hello there");

// Import the built-in http module
const http = require("http")

// Create the server
const server = http.createServer((request, response) => {
  // Send response status and headers
  response.writeHead(200, { "Content-Type": "text/plain" });

  // Send the response body
  response.end("Hello! This is my first Node.js server 🚀");
});

// Tell the server which port to listen on
const PORT = 3000;

// Start the server
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
