const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const filePath = "./users.json";

function readUsers() {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
}

// Add User
app.post("/user", (req, res) => {
  const users = readUsers();
  const { name, email, age } = req.body;

  const exists = users.find((user) => user.email === email);
  if (exists) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const id = users.length > 0 ? users[users.length - 1].id + 1 : 1;
  const newUser = { id, name, email, age };

  users.push(newUser);
  saveUsers(users);

  res.status(201).json(newUser);
});

// Get Users By Name
app.get("/user/getByName", (req, res) => {
  const users = readUsers();
  const name = req.query.name || "";

  const result = users.filter((user) =>
    user.name.toLowerCase().includes(name.toLowerCase())
  );

  if (result.length === 0) {
    return res.status(404).json({ message: "No users found with this name" });
  }

  res.json(result);
});

// Filter Users By Minimum Age
app.get("/user/filter", (req, res) => {
  const users = readUsers();
  const minAge = Number(req.query.minAge);

  const result = users.filter((user) => user.age >= minAge);

  if (result.length === 0) {
    return res.status(404).json({ message: "No users found with this age" });
  }

  res.json(result);
});

// Get All Users
app.get("/user", (req, res) => {
  res.json(readUsers());
});

// Get User By ID
app.get("/user/:id", (req, res) => {
  const users = readUsers();
  const user = users.find((item) => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

// Update User
app.patch("/user/:id", (req, res) => {
  const users = readUsers();
  const user = users.find((item) => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email, age } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (age) user.age = age;

  saveUsers(users);
  res.json(user);
});

// Delete User
app.delete("/user/:id", (req, res) => {
  const users = readUsers();
  const index = users.findIndex((item) => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deleted = users.splice(index, 1);
  saveUsers(users);

  res.json({ message: "User deleted", user: deleted[0] });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
