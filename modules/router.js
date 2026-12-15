// Decides which handler answers a request.
import { getAll, getById, create } from './storage.js';
import { validateInternship } from './validator.js';
import { sendJson, sendError, sendNotFoundPage, sendStaticFile, readBody } from './http-utils.js';

async function listInternships(res, url) {
  const list = await getAll();
  const field = url.searchParams.get('field');
  // No filter (or an empty one) means "show everything".
  if (!field) return sendJson(res, 200, list);

  const wanted = field.toLowerCase();
  sendJson(res, 200, list.filter((item) => item.field.toLowerCase() === wanted));
}

async function showInternship(res, id) {
  const record = await getById(id);
  if (!record) return sendError(res, 404, `Internship with id ${id} not found`);
  sendJson(res, 200, record);
}

async function addInternship(req, res) {
  const text = await readBody(req);
  if (text === null) return sendError(res, 400, 'Request body is larger than 1 MB');

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    // Bad input is the client's mistake (400), not a server error (500).
    return sendError(res, 400, 'Request body is not valid JSON');
  }

  const { error, data } = validateInternship(body);
  if (error) return sendError(res, 400, error);

  sendJson(res, 201, await create(data));
}

function methodNotAllowed(res, allow) {
  sendError(res, 405, 'Method Not Allowed', { Allow: allow });
}

async function route(req, res) {
  let url;
  try {
    url = new URL(req.url, 'http://localhost');
  } catch {
    return sendError(res, 400, 'Invalid URL');
  }
  const { pathname } = url;

  if (pathname === '/api/internships') {
    if (req.method === 'GET') return listInternships(res, url);
    if (req.method === 'POST') return addInternship(req, res);
    return methodNotAllowed(res, 'GET, POST');
  }

  const match = pathname.match(/^\/api\/internships\/([^/]+)$/);
  if (match) {
    if (req.method === 'GET') return showInternship(res, match[1]);
    return methodNotAllowed(res, 'GET');
  }

  if (pathname === '/api' || pathname.startsWith('/api/')) {
    return sendError(res, 404, 'Not found');
  }

  if (req.method === 'GET' && await sendStaticFile(res, pathname)) return;

  sendNotFoundPage(res);
}

export async function handleRequest(req, res) {
  try {
    // "await" is required here, otherwise errors would escape this try...catch.
    await route(req, res);
  } catch (error) {
    // Details go to our terminal only; the client must not see them.
    console.error(error);
    if (res.headersSent) return res.end();
    sendError(res, 500, 'Internal Server Error');
  }
}
