const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let todos = [{ id: 1, title: "My first task" }];

app.get("/api/todos", (req, res) => {
  res.json(todos);
});

app.post("/api/todos", (req, res) => {
  const todo = { id: Date.now(), title: req.body.title };
  todos.push(todo);
  res.status(201).json(todo);
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});