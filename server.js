const express = require("express");
const rateLimit = require("express-rate-limit");

const app = express();

app.use(express.static("public"));

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 3,
  message: {
    message: "Too many requests. Try again later."
  }
});

app.get("/posts", limiter, async (req, res) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");

  const data = await response.json();

  res.json(data.slice(0, 5));
});

app.listen(3000, () => {
  console.log("Server running on", "http://localhost:3000");
});