// Entry point: only creates the server and connects the modules.
import { createServer } from 'node:http';
import { handleRequest } from './modules/router.js';
import { logRequest } from './modules/logger.js';

const port = process.env.PORT || 3000;

const server = createServer((req, res) => {
  // Subscribe to logging first, so that every response gets a log line.
  logRequest(req, res);
  handleRequest(req, res);
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
