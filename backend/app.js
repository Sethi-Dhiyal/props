const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(cors({
  origin: "http://localhost:5173",  // Make sure it matches your frontend port
  credentials: true,
}));
app.use(express.json());


// Default route for root URL
app.get('/', (req, res) => {
  res.send('Server is running on port 4001!');
});

app.get("/", (req, res) => {
  res.send("API is working");
});


app.use("/api", userRoutes);

module.exports = app;
