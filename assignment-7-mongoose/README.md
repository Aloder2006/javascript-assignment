# Sticky Notes | Assignment 8

Express and Mongoose. The code is split into `src/app/users`, `src/app/notes`, and `src/common`.

## Run

Use Node.js 22 or later and start a local MongoDB server.

```sh
npm ci
cp .env.example .env
npm start
```

The default URL is `http://localhost:3000`. Set `MONGO_URI` in `.env` if your MongoDB server is elsewhere.

## Try the API

Import `postman_collection.json` into Postman and run the collection from top to bottom on a practice database. It creates a demo account, saves the ID from the login response, and uses that ID for the user and note requests. It deletes the demo notes and account at the end. If you use a different port, edit the collection's `baseUrl` variable.

For manual requests, pass the user ID as `?id=...` (`?userId=...` is also accepted). Use `/users/<userId>?id=<userId>` for the user update. Note routes use the note ID in the path where required and the user ID in the query, for example `/notes/<noteId>?id=<userId>`.

- `GET /notes/paginate-sort?id=...&page=1&limit=10` sorts newest first.
- `GET /notes/note-by-content?id=...&content=...` matches content exactly.
- `GET /notes/aggregate?id=...&title=...` optionally searches title text, ignoring case.
- `PATCH /notes/all?id=...` takes a JSON body with `title`. `DELETE /notes?id=...` deletes every note belonging to that user ID.

The query ID is used as the acting user, as required by the sheet. No auth header is required. This is a local practice API, not a production login or session system. Passwords are hashed and are not returned by `GET /users`.

The sheet numbers the `PATCH /notes/all` description and its URL separately. The collection has one request for that operation: 5 user endpoints and 11 note endpoints in total.

## Submission

If you need a collection link for the email, import the JSON in Postman and copy the collection's share link. `bonus.js` contains the Longest Common Prefix solution for the separate LeetCode submission.
