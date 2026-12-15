# Screenshots to take

On macOS press `Cmd+Shift+4`, then `Space`, and click a window. Put the files into `screenshots/`.
POST requests change `data/internships.json`. To undo this afterwards: `git restore data/internships.json`.

## Terminal
- [ ] 1. `screenshots/01-versions.png`: run `node -v; npm -v; git --version`.
- [ ] 2. `screenshots/02-git-log.png`: run `git log --format='%h %an <%ae> %s'`.
- [ ] 3. `screenshots/03-server-start.png`: run `npm start`, show the "Server running" line.
- [ ] 4. `screenshots/04-request-log.png`: open the page, then run `cat logs/requests.log` in a second tab.

## WebStorm
- [ ] 5. `screenshots/05-structure.png`: Project tool window (`Cmd+1`) with all folders expanded.
- [ ] 6. `screenshots/06-server.png`: open `server.js`.
- [ ] 7. `screenshots/07-router.png`: open `modules/router.js`, function `route`.
- [ ] 8. `screenshots/08-storage.png`: open `modules/storage.js`, the queue and `create`.
- [ ] 9. `screenshots/09-validator.png`: open `modules/validator.js`.
- [ ] 10. `screenshots/10-logger.png`: open `modules/logger.js`.
- [ ] 11. `screenshots/11-http-utils.png`: open `modules/http-utils.js`.
- [ ] 12. `screenshots/12-data.png`: open `data/internships.json`.

## Browser (`http://localhost:3000`, server running)
- [ ] 13. `screenshots/13-list.png`: the page with all cards.
- [ ] 14. `screenshots/14-filter.png`: choose `backend` in the Field filter.
- [ ] 15. `screenshots/15-form-error.png`: click "Add internship" with an empty form.
- [ ] 16. `screenshots/16-form-success.png`: fill all inputs correctly and submit; show the message and the new card.
- [ ] 17. `screenshots/17-not-found.png`: open `http://localhost:3000/unknown`.
- [ ] 18. `screenshots/18-mobile.png`: open DevTools (`Cmd+Option+I`), device toolbar (`Cmd+Shift+M`), width 375.

## Postman (Import `docs/postman_collection.json`)
- [ ] 19. `screenshots/19-get-all.png`: send "200 - all internships" (do this first, it saves the id).
- [ ] 20. `screenshots/20-get-filter.png`: send "200 - filter backend".
- [ ] 21. `screenshots/21-get-one.png`: send "200 - one record".
- [ ] 22. `screenshots/22-post-201.png`: send "201 - create".
- [ ] 23. `screenshots/23-post-400.png`: send "400 - impossible date".
- [ ] 24. `screenshots/24-404.png`: send "404 - unknown id".
- [ ] 25. `screenshots/25-405.png`: send "405 - DELETE collection", open the Headers tab to show `Allow`.
- [ ] 26. `screenshots/26-500.png`: copy the data file (`cp data/internships.json /tmp/backup.json`), break it
      (`echo '{broken' > data/internships.json`), send "200 - all internships" (answer: 500), then restore it
      (`cp /tmp/backup.json data/internships.json`).
