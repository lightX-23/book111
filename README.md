# Express Book Review API

Implementation scaffold for the IBM Node.js final module. Application source is in `final_project/`.

## Run
```bash
cd final_project
npm install
npm start
```
Server default: http://localhost:5000

## API
- GET / — all books
- GET /isbn/:isbn
- GET /author/:author
- GET /title/:title
- GET /review/:isbn
- POST /customer/register — JSON username/password
- POST /customer/login — JSON username/password
- PUT /customer/auth/review/:isbn — authenticated review update
- DELETE /customer/auth/review/:isbn — authenticated review delete

**Important:** This repository is a working-code scaffold, not a GitHub fork. The Coursera rubric explicitly requires a fork of `ibm-developer-skills-network/expressBookReviews`; this repository's fork relationship must be established separately. Replace the illustrative catalogue with the IBM starter data before submitting evidence.
