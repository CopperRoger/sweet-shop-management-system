const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

// temporary storage
let sweets = [];

app.post("/api/auth/register", (req, res) => {
  res.sendStatus(201);
});

app.post("/api/auth/login", (req, res) => {
  const token = jwt.sign({ email: req.body.email }, "secret");
  res.status(200).json({ token });
});

app.post("/api/sweets", (req, res) => {
  const sweet = {
    id: sweets.length + 1,
    name: req.body.name,
    category: req.body.category,
    price: req.body.price,
    quantity: req.body.quantity
  };
  sweets.push(sweet);
  res.sendStatus(201);
});

app.get("/api/sweets", (req, res) => {
  res.status(200).json(sweets);
});

module.exports = app;
