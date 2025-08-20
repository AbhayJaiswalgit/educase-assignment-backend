const express = require("express");
const pool = require("./db");
const app = express();
const { addSchool, listSchools } = require("./controllers/schoolController");

app.use(express.json());

(async () => {
  try {
    const [rows] = await pool.query("SELECT 1");
    console.log("Database connected successfully");
  } catch (err) {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  }
})();

app.post("/addSchool", addSchool);
app.get("/listSchools", listSchools);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
