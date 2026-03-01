const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Connect to MongoDB (Docker container name)
const mongoUrl = "mongodb://mongo-item:27017/itemdb";

const Item = mongoose.model("Item", {
  name: String
});

// GET all items
app.get("/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// POST new item
app.post("/items", async (req, res) => {
  const item = new Item(req.body);
  await item.save();
  res.status(201).json(item);
});

// GET item by id
app.get("/items/:id", async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).send("Not found");
  res.json(item);
});

const start = async () => {
  try {
    await mongoose.connect(mongoUrl);
    app.listen(8081, () => console.log("Item Service running"));
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  }
};

start();