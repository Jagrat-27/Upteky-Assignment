const express = require("express");
const cors = require("cors");
const db = require("./db");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const createTableQuery = `
  CREATE TABLE IF NOT EXISTS feedbacks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150),
    message TEXT NOT NULL,
    rating INT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

db.query(createTableQuery, (err) => {
  if (err) console.log("Table creation error", err);
});

app.post("/api/feedback", (req, res) => {
  const { name, email, message, rating } = req.body;

  if (!name || !message) {
    return res.status(400).json({ error: "Name and Message required" });
  }

  const query = `INSERT INTO feedbacks (name, email, message, rating) VALUES (?, ?, ?, ?)`;

  db.query(query, [name, email, message, rating], (err, result) => {
    if (err) return res.status(500).json({ error: "Database Insert Error" });
    res.json({ message: "Feedback submitted" });
  });
});

app.get("/api/feedback", (req, res) => {
  db.query("SELECT * FROM feedbacks ORDER BY createdAt DESC", (err, rows) => {
    if (err) return res.status(500).json({ error: "Database Fetch Error" });
    res.json(rows);
  });
});

app.get("/api/stats", (req, res) => {
  const query = `SELECT 
      COUNT(*) AS total,
      AVG(rating) AS avgRating,
      SUM(CASE WHEN rating >= 4 THEN 1 ELSE 0 END) AS positive,
      SUM(CASE WHEN rating < 3 THEN 1 ELSE 0 END) AS negative
    FROM feedbacks`;

  db.query(query, (err, rows) => {
    if (err) return res.status(500).json({ error: "Stats Error" });
    res.json(rows[0]);
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});