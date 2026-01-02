// backend/index.js
const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());


app.get("/", (req, res) => {
  res.send("✅ Backend is running successfully");
});

// health check route (optional but professional)
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Backend service is healthy",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
