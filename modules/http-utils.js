// Small helpers for reading requests and sending responses.
import { readFile } from 'node:fs/promises';

const MAX_BODY_BYTES = 1024 * 1024; // 1 MB

const publicDir = new URL('../public/', import.meta.url);

// Whitelist: only these paths can be read from disk, so "../" tricks are impossible.
const staticFiles = new Map([
  ['/', { name: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/style.css', { name: 'style.css', type: 'text/css; charset=utf-8' }],
  ['/app.js', { name: 'app.js', type: 'text/javascript; charset=utf-8' }],
]);

function send(res, status, type, content, headers = {}) {
  res.writeHead(status, { 'Content-Type': type, ...headers });
  res.end(content);
}

export function sendJson(res, status, data, headers) {
  send(res, status, 'application/json; charset=utf-8', JSON.stringify(data), headers);
}

// Every JSON error has the same shape: { "error": "message" }.
export function sendError(res, status, message, headers) {
  sendJson(res, status, { error: message }, headers);
}

export function sendNotFoundPage(res) {
  const html = '<!DOCTYPE html><html lang="en"><head><title>Not Found</title></head>'
    + '<body><h1>Not Found</h1><p><a href="/">Back to the board</a></p></body></html>';
  send(res, 404, 'text/html; charset=utf-8', html);
}

// Returns false if the path is not in the whitelist.
export async function sendStaticFile(res, pathname) {
  const file = staticFiles.get(pathname);
  if (!file) return false;

  const content = await readFile(new URL(file.name, publicDir));
  send(res, 200, file.type, content);
  return true;
}

// Returns the body as a string, or null if it is larger than the limit.
export async function readBody(req) {
  const chunks = [];
  let size = 0;

  for await (const chunk of req) {
    size += chunk.length;
    // After the limit we stop keeping data but still read it, so the client can get our answer.
    if (size <= MAX_BODY_BYTES) chunks.push(chunk);
  }

  if (size > MAX_BODY_BYTES) return null;
  // Join bytes first: one letter (Cyrillic, emoji) can be split between two chunks.
  return Buffer.concat(chunks).toString('utf8');
}
