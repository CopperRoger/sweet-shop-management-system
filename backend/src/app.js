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

app.post("/api/sweets/:id/purchase", (req, res) => {
  const sweet = sweets.find(s => s.id === Number(req.params.id));
  if (!sweet || sweet.quantity <= 0) {
    return res.status(400).json({ error: "Out of stock" });
  }
  sweet.quantity -= 1;
  res.sendStatus(200);
});
app.get("/api/sweets/search", (req, res) => {
  const { name, category } = req.query;

  let results = sweets;

  if (name) {
    results = results.filter(s =>
      s.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  if (category) {
    results = results.filter(s =>
      s.category.toLowerCase() === category.toLowerCase()
    );
  }

  res.status(200).json(results);
});
app.delete("/api/sweets/:id", (req, res) => {
  sweets = sweets.filter(s => s.id !== Number(req.params.id));
  res.sendStatus(200);
});


module.exports = app;
