# Assignment 7: MongoDB

## Run the API

Use Node.js 22.9+ and MongoDB 5.0 or newer. Start MongoDB, then run these commands from this folder:

```sh
npm ci
cp .env.example .env
npm start
```

Edit `MONGODB_URI` in `.env` if your MongoDB is not running locally. The default API URL is `http://127.0.0.1:3000`, and the API uses `assignment7_api` as its database. This is a local practice API without authentication.

Import `postman_collection.json` in Postman and run the 19 requests in order against a fresh practice database. The setup requests create `books` and `logs` before the insert requests use them. The batch request saves the ID of `Future` for the log request. If you send that request by itself, use a real book ID as `book_id`. Step 15 deletes books published before 2000, so don't run this against your own retained data. To repeat the run, set `DB_NAME` to a new empty database and restart the API.

The written requirements are used when a screenshot differs: the year search includes both bounds, the delete request is `DELETE /books/before-year?year=2000`, and the genre request is a `GET`. The integer query matches BSON `int` and `long` years, not strings or doubles.

## Run the mongosh solutions

Run the file in order on a fresh practice database. It uses `assignment7_shell`, separate from the API database.

```sh
mongosh "mongodb://127.0.0.1:27017" --file mongosh-solutions.txt
```

You can also paste the numbered commands into `mongosh`. For another run, first change the database name on the first line to a new practice database.

## Submit

`bonus.js` contains the Roman to Integer function. Paste it into that LeetCode problem if your submission requires the online result. To include a Postman share link in the assignment email, import `postman_collection.json` and use Postman's sharing controls to copy the collection link.
