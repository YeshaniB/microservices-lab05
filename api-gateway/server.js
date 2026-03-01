const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use("/items", createProxyMiddleware({
  target: "http://item-service:8081",
  changeOrigin: true,
  pathRewrite: (path) => "/items" + path
}));

app.use("/orders", createProxyMiddleware({
  target: "http://order-service:8082",
  changeOrigin: true,
  pathRewrite: (path) => "/orders" + path
}));

app.use("/payments", createProxyMiddleware({
  target: "http://payment-service:8083",
  changeOrigin: true,
  pathRewrite: (path) => "/payments" + path
}));

app.listen(8080, () => console.log("Gateway running"));