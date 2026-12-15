// Writes one line per request to the terminal and to logs/requests.log.
import { appendFile, mkdir } from 'node:fs/promises';

const logDir = new URL('../logs/', import.meta.url);
const logFile = new URL('requests.log', logDir);

export function logRequest(req, res) {
  const start = Date.now();

  // "finish" fires after the response is sent, so the status code is final.
  res.on('finish', async () => {
    const time = new Date().toISOString();
    const line = `[${time}] ${req.method} ${req.url} ${res.statusCode} ${Date.now() - start}ms`;
    console.log(line);

    try {
      await mkdir(logDir, { recursive: true });
      await appendFile(logFile, line + '\n');
    } catch (error) {
      // A broken log must not stop the server.
      console.error('Could not write the log:', error.message);
    }
  });
}
