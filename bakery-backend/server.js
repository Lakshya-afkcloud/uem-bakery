//dotenv in server.js

require("dotenv").config();


const connectDB = require("./config/db");
connectDB();

const express = require("express");

const app = express();

app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));

app.get("/", (req, res) => {
  res.send("Server working without DB");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});