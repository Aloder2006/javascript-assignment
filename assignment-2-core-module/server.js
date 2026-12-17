const http = require("http");
const fs = require("fs");

const filePath = "./users.json";

function readUsers() {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
}

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function getBody(req, callback) {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    if (!body) return callback({});
    try {
      callback(JSON.parse(body));
    } catch (err) {
      callback(null);
    }
  });
}

const server = http.createServer((req, res) => {
  const method = req.method;
  const url = req.url;
  const parts = url.split("/").filter((part) => part !== "");

  // GET /user
  if (method === "GET" && parts.length === 1 && parts[0] === "user") {
    return send(res, 200, readUsers());
  }

  // GET /user/:id
  if (method === "GET" && parts.length === 2 && parts[0] === "user") {
    const users = readUsers();
    const user = users.find((item) => item.id === Number(parts[1]));

    if (!user) return send(res, 404, { message: "User not found" });

    return send(res, 200, user);
  }

  // POST /user
  if (method === "POST" && parts.length === 1 && parts[0] === "user") {
    getBody(req, (body) => {
      if (!body) return send(res, 400, { message: "Invalid body" });

      const users = readUsers();
      const exists = users.find((item) => item.email === body.email);

      if (exists) return send(res, 400, { message: "Email already exists" });

      const id = users.length > 0 ? users[users.length - 1].id + 1 : 1;
      const newUser = { id, name: body.name, email: body.email, age: body.age };

      users.push(newUser);
      saveUsers(users);

      send(res, 201, newUser);
    });
    return;
  }

  // PATCH or PUT /user/:id
  if ((method === "PATCH" || method === "PUT") && parts.length === 2 && parts[0] === "user") {
    getBody(req, (body) => {
      if (!body) return send(res, 400, { message: "Invalid body" });

      const users = readUsers();
      const user = users.find((item) => item.id === Number(parts[1]));

      if (!user) return send(res, 404, { message: "User not found" });

      if (body.name) user.name = body.name;
      if (body.email) user.email = body.email;
      if (body.age) user.age = body.age;

      saveUsers(users);
      send(res, 200, user);
    });
    return;
  }

  // DELETE /user/:id
  if (method === "DELETE" && parts.length === 2 && parts[0] === "user") {
    const users = readUsers();
    const index = users.findIndex((item) => item.id === Number(parts[1]));

    if (index === -1) return send(res, 404, { message: "User not found" });

    const deleted = users.splice(index, 1);
    saveUsers(users);

    return send(res, 200, { message: "User deleted", user: deleted[0] });
  }

  send(res, 404, { message: "Route not found" });
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
