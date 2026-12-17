# Assignment 5: Sequelize API

## MySQL

1. Install Node.js 20.17 or newer and run `npm ci --omit=dev`.
2. Create the database in MySQL: `CREATE DATABASE IF NOT EXISTS assignment5;`
3. Copy `.env.example` to `.env` and set the MySQL connection details. The MySQL user needs permission to create the tables in that database.
4. Run `npm start`. Sequelize creates the tables if they do not exist. The API listens at `http://127.0.0.1:3000` by default.

## SQLite and tests

Run `npm ci` to also install the SQLite test driver. Set `DB_DIALECT=sqlite` in `.env` to run the app without MySQL. It creates a local `assignment5.sqlite` file. `npm test` uses a separate in-memory SQLite database and never touches MySQL or the local SQLite file. If the SQLite driver does not load on Linux, try `npm rebuild sqlite3 --build-from-source` with the usual Node build tools installed.

## Postman

Import `postman_collection.json`. The 14 requests have example bodies and tests. Run the full collection in order against a test database, or set the collection variables for the individual requests you want. The collection creates a demo user, post and comments, then soft-deletes the demo post. For an assignment submission that asks for a link, share the collection from your own Postman workspace after import.

This is a local assignment API, not a production login system. For the owner checks, send `userId` in the JSON body for both post deletion and comment updates. `PUT /users/:id` deliberately skips Sequelize validation as requested. Its create branch can take the sheet's example without a password, but signup requires one. Passwords, when set, are hashed and never returned.

`bonus.js` is the in-place Remove Element solution. Submit it to LeetCode separately if the assignment requires an accepted submission.
