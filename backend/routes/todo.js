const express = require("express");
const router = express.Router();


let todos = [];
let nextId = 1;

const isNonEmptyString = (v) => typeof v === "string" && v.trim().length > 0;
const isBoolean = (v) => typeof v === "boolean";


router.get("/", (req, res) => {
  res.json(todos);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });

  res.json(todo);
});


router.post("/", (req, res) => {
  const { title, completed } = req.body;

  if (!isNonEmptyString(title)) {
    return res.status(400).json({
      error: "title is required and must be a non-empty string",
    });
  }

  if (completed !== undefined && !isBoolean(completed)) {
    return res.status(400).json({ error: "completed must be boolean" });
  }

  const todo = {
    id: nextId++,
    title: title.trim(),
    completed: completed ?? false,
    createdAt: new Date().toISOString(),
  };

  todos.push(todo);
  res.status(201).json(todo);
});


router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });

  const { title, completed } = req.body;

  if (title !== undefined && !isNonEmptyString(title)) {
    return res.status(400).json({ error: "title must be a non-empty string" });
  }

  if (completed !== undefined && !isBoolean(completed)) {
    return res.status(400).json({ error: "completed must be boolean" });
  }

  if (title !== undefined) todo.title = title.trim();
  if (completed !== undefined) todo.completed = completed;

  res.json(todo);
});


router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "Todo not found" });

  todos.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
