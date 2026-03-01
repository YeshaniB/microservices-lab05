const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongo-order:27017/orderdb");

const Order = mongoose.model("Order", {
  item: String,
  quantity: Number,
  customerId: String,
  status: { type: String, default: "PENDING" }
});

// GET all orders
app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// POST new order
app.post("/orders", async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.status(201).json(order);
});

// GET order by id
app.get("/orders/:id", async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).send("Not found");
  res.json(order);
});

app.listen(8082, () => console.log("Order Service running"));