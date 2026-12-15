# Report notes

Task numbers 0-9 follow the sections of the assignment text: Setup, Git, Data, Storage, Server and routes,
POST body, Logging and errors, Frontend, Verification, Deliverables. If your assignment sheet numbers the
tasks differently, renumber these headings.

## Task 0. Setup
1. Checked the tools: Node.js v24.13.0, npm 11.6.2, git 2.39.5 (`docs/test-results.txt`, section 0).
2. The repository already existed with one "Initial commit", so `git init` was not needed.
3. Set the name, ES modules and the `start` / `dev` scripts: `package.json` lines 2, 6, 8-11.
4. Listed ignored files: `.gitignore` lines 1-7.

## Task 1. Git and GitHub
1. Used the git identity already configured on the Mac (`git config user.name` / `user.email`).
2. Turned off attribution texts before committing: `.claude/settings.json` (not committed).
3. Committed on the branch `assignment-1`; nothing was pushed.
4. Checked authors and messages with `git log --format='%an <%ae>%n%B'`.

## Task 2. Data
1. Wrote 10 records with fictional companies, UUID ids and 2027 deadlines: `data/internships.json`.
2. All seven values of `field` are present.

## Task 3. Storage
1. Built file paths from `import.meta.url`: `modules/storage.js` lines 6-8.
2. Made a promise queue that survives a failed task: `modules/storage.js` lines 11-18.
3. Wrote to a temp file and renamed it: `modules/storage.js` lines 20-25.
4. Created the file when it is missing (`ENOENT`): `modules/storage.js` lines 29-36.
5. Threw on broken JSON or a non-array, without writing: `modules/storage.js` lines 38-43.
6. Exported `getAll`, `getById`, `create`: `modules/storage.js` lines 46-64.

## Task 4. Server and routes
1. Created the server and chose the port: `server.js` lines 6-16.
2. Parsed the URL, 400 if it cannot be parsed: `modules/router.js` lines 45-51.
3. Routed the collection and one record, with 405 and `Allow`: `modules/router.js` lines 40-42 and 53-63.
4. 404 as JSON under `/api`, as HTML elsewhere: `modules/router.js` lines 65-71.
5. Filtered by `field`, ignoring case: `modules/router.js` lines 6-14.
6. Returned one record or 404: `modules/router.js` lines 16-20.
7. Served static files from a whitelist: `modules/http-utils.js` lines 8-13 and 35-43.
8. Set `Content-Type` with `charset=utf-8` and the error shape: `modules/http-utils.js` lines 15-33.

## Task 5. POST body
1. Read the body with `for await`, limit 1 MB, `Buffer.concat`: `modules/http-utils.js` lines 45-59.
2. Answered 400 for a large body or invalid JSON: `modules/router.js` lines 22-32.
3. Checked that the body is a plain object and every field has the right type: `modules/validator.js` lines 21-45.
4. Checked that the deadline is a real date, not past, in 2027: `modules/validator.js` lines 6-19.
5. Copied the fields one by one: `modules/validator.js` lines 47-64.
6. Generated the `id` on the server: `modules/storage.js` line 59.

## Task 6. Logging and errors
1. Wrote one line per request on `finish`, to the terminal and the file: `modules/logger.js` lines 7-24.
2. Connected the logger before the router: `server.js` lines 8-12.
3. Caught unexpected errors and answered 500 without details: `modules/router.js` lines 74-84.

## Task 7. Frontend
1. Page with a filter, a card list and a `novalidate` form: `public/index.html`.
2. Loaded and filtered the list with `fetch`: `public/app.js` lines 28-42 and 85-86.
3. Built cards with `textContent` only: `public/app.js` lines 7-26.
4. Converted the form values to the right types: `public/app.js` lines 44-58.
5. Sent the POST, showed the server's message, reloaded the list: `public/app.js` lines 60-83.
6. Responsive layout and focus states: `public/style.css` lines 25-39 and 115-121.

## Task 8. Verification
1. Ran every route and error case with curl against `npm start` on port 3457: `docs/test-results.txt`, sections 1-7.
2. Sent 10 parallel POSTs, all 10 saved with unique ids: section 8.
3. Made the log file unwritable, the server kept answering: section 9.
4. Tested the page in headless Chrome: section 11.
5. Replayed all 23 requests of the Postman collection with a script: section 12.
6. Restored the data file after each run and stopped only the test servers.

## Task 9. Deliverables
1. `README.md`, `docs/test-results.txt`, `docs/postman_collection.json`, this file, `docs/SCREENSHOTS.md`,
   `docs/DEFENSE_RU.md` (not committed, as required).

## Problems we hit and how we solved them
1. The first run of the test script failed with exit code 127: the temporary folder for the script did not
   exist yet, so the script was never written. Created the folder and ran it again. The data file was not touched.
2. When the test sent the broken body `{broken`, curl printed two `CFPropertyListCreateFromXMLData()` warnings.
   They are printed by the `curl` process, not by our server, and the response was still the expected 400.
   We did not investigate the cause.
3. The starter `package.json` had an uncommitted change of `name` (`${PROJECT_NAME}` to `untitled`). It was
   replaced with `internship-board`.
4. `.idea/` is in `.gitignore`, but `.idea/.gitignore` was already tracked by the initial commit, so git still
   tracks that one file. We left it as it is.
