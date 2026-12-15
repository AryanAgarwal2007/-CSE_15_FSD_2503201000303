const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Home Route
app.get("/", (req, res) => {
  res.send("E-Commerce Management System API is running");
});

// Product Routes
app.use("/api/products", productRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
