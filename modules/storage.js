// Reads and writes data/internships.json.
import { readFile, writeFile, rename, mkdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

// Paths are built from this file's location, so the server works from any folder.
const dataDir = new URL('../data/', import.meta.url);
const dataFile = new URL('internships.json', dataDir);
const tempFile = new URL('internships.json.tmp', dataDir);

// All file operations wait in one line, so two requests never touch the file at once.
let queue = Promise.resolve();

function enqueue(task) {
  const result = queue.then(task);
  // The caller still gets the error, but the next task in the queue must run anyway.
  queue = result.catch(() => {});
  return result;
}

async function writeList(list) {
  await mkdir(dataDir, { recursive: true });
  // Write a temp file and rename it: a crash cannot leave a half-written data file.
  await writeFile(tempFile, JSON.stringify(list, null, 2) + '\n');
  await rename(tempFile, dataFile);
}

async function readList() {
  let text;
  try {
    text = await readFile(dataFile, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    // No file yet (first run): start with an empty list.
    await writeList([]);
    return [];
  }

  // Broken JSON throws here. We do not catch it, so the broken file is never overwritten.
  const list = JSON.parse(text);
  if (!Array.isArray(list)) {
    throw new Error('internships.json must contain an array');
  }
  return list;
}

export function getAll() {
  return enqueue(readList);
}

export async function getById(id) {
  const list = await getAll();
  return list.find((item) => item.id === id);
}

export function create(data) {
  // Read and write are one queued task, otherwise parallel POSTs would lose records.
  return enqueue(async () => {
    const list = await readList();
    const record = { id: randomUUID(), ...data };
    list.push(record);
    await writeList(list);
    return record;
  });
}
