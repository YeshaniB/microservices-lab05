const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongo-payment:27017/paymentdb");

const Payment = mongoose.model("Payment", {
  orderId: String,
  amount: Number,
  method: String,
  status: { type: String, default: "SUCCESS" }
});

// GET all payments
app.get("/payments", async (req, res) => {
  const payments = await Payment.find();
  res.json(payments);
});

// POST process payment
app.post("/payments/process", async (req, res) => {
  const payment = new Payment(req.body);
  await payment.save();
  res.status(201).json(payment);
});

// GET payment by id
app.get("/payments/:id", async (req, res) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) return res.status(404).send("Not found");
  res.json(payment);
});

app.listen(8083, () => console.log("Payment Service running"));