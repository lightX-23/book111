# IBM Express Book Reviews — implementation
Application source is under `final_project/`.

## Run locally
```bash
cd final_project
npm install
npm start
```
Server: `http://localhost:5000`

## Routes
- `GET /` — all books
- `GET /isbn/:isbn`, `GET /author/:author`, `GET /title/:title`
- `GET /review/:isbn`
- `POST /customer/register`, `POST /customer/login`
- `PUT /customer/auth/review/:isbn`, `DELETE /customer/auth/review/:isbn`

**Submission note:** `lightX-23/book111` is not a fork of `ibm-developer-skills-network/expressBookReviews`. Fork origin still needs to be established in GitHub before submitting.
