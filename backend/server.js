const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/subscribe", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const sql = "INSERT INTO newsletters (email) VALUES (?)";
  db.query(sql, [email], (err, result) => {
    if (err) {
      res.status(500).json({ message: "Database error" });
    } else {
      res.json({ message: "Subscribed successfully" });
    }
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
