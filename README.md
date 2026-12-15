# Internship Board

Assignment 1: a Node.js server without frameworks. It shows internships, filters them by field and adds new ones.
Only built-in Node.js modules are used, there are no npm dependencies.

Authors: Kakhar Nassyrkhan, Nurasyl Raiskaliev (group SE-2506).

## How to run

Developed and tested on Node.js 24.13.0.

```bash
npm start              # http://localhost:3000
npm run dev            # restarts after code changes
PORT=4000 npm start    # another port
```

There is nothing to install.

## Structure

```
server.js              creates the server and connects the modules
modules/router.js      routing and request handlers
modules/storage.js     getAll(), getById(id), create(data)
modules/validator.js   checks the POST body
modules/http-utils.js  sendJson, sendError, readBody, static files
modules/logger.js      request log
data/internships.json  the data
public/                index.html, style.css, app.js
logs/requests.log      created while the server runs
docs/                  test results, Postman collection, report notes
```

## Routes

| Method | Path | Result |
|---|---|---|
| GET | `/`, `/style.css`, `/app.js` | the web page, 200 |
| GET | `/api/internships` | all records, 200 |
| GET | `/api/internships?field=backend` | filtered records (case-insensitive), 200 |
| GET | `/api/internships/:id` | one record, 200, or 404 |
| POST | `/api/internships` | 201 with the new record, or 400 |
| other | the two API paths | 405 with an `Allow` header |
| any | other `/api/...` paths | 404 JSON |
| any | other paths | 404 HTML page |

Errors from the API look like `{ "error": "message" }`. Unexpected problems (for example a broken data file) give
500 `{ "error": "Internal Server Error" }`; the details are printed in the server terminal.

## Record fields

| Field | Rule |
|---|---|
| `id` | UUID, created by the server |
| `title`, `company`, `city` | non-empty strings |
| `field` | `backend`, `frontend`, `mobile`, `data`, `design`, `qa` or `devops` |
| `salary` | integer, KZT per month, 0 or greater |
| `remote` | `true` or `false` |
| `deadline` | real date `YYYY-MM-DD`, in 2027, not in the past |
| `skills` | non-empty array of non-empty strings |

## curl examples

```bash
curl -i http://localhost:3000/api/internships
curl -i 'http://localhost:3000/api/internships?field=backend'
curl -i http://localhost:3000/api/internships/42

curl -i -X POST http://localhost:3000/api/internships \
  -H 'Content-Type: application/json' \
  -d '{"title":"Node Intern","company":"Test Company","city":"Almaty","field":"backend","salary":100000,"remote":true,"deadline":"2027-05-20","skills":["Node.js","Git"]}'

curl -i -X DELETE http://localhost:3000/api/internships   # 405
```
