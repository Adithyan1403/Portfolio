// server.js — backend for the portfolio contact form
// Stores every submission in MySQL (viewable directly in MySQL Workbench)
// and also serves a password-protected page to view them from the browser.

const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "changeme";

app.use(express.json());
app.use(express.static(path.join(__dirname))); // serves adhi.html, adhi.css, adhi.js, images

// ---- MySQL connection pool ----
// Reads connection details from .env (see .env.example)
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "portfolio_db",
  waitForConnections: true,
  connectionLimit: 10,
});

// ---- API: receive form submissions ----
app.post("/api/contact", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  try {
    await pool.execute(
      "INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)",
      [name, email, phone || "", subject || "", message]
    );
    res.status(201).json({ success: true });
  } catch (err) {
    console.error("Database error:", err.message);
    res.status(500).json({ error: "Could not save your message. Please try again." });
  }
});

// ---- Simple password check for the admin view ----
// Visit /admin?key=YOUR_ADMIN_PASSWORD
function checkAdminKey(req, res, next) {
  if (req.query.key === ADMIN_PASSWORD) return next();
  res.status(401).send("Unauthorized. Add ?key=YOUR_ADMIN_PASSWORD to the URL.");
}

// ---- Admin: view all submissions who contacted you ----
app.get("/admin", checkAdminKey, async (req, res) => {
  let rows = [];
  try {
    const [result] = await pool.query("SELECT * FROM contacts ORDER BY created_at DESC");
    rows = result;
  } catch (err) {
    return res.status(500).send("Database error: " + err.message);
  }

  const tableRows = rows.map(r => `
    <tr>
      <td>${r.id}</td>
      <td>${escapeHtml(r.name)}</td>
      <td>${escapeHtml(r.email)}</td>
      <td>${escapeHtml(r.phone)}</td>
      <td>${escapeHtml(r.subject)}</td>
      <td>${escapeHtml(r.message)}</td>
      <td>${r.created_at}</td>
    </tr>
  `).join("");

  res.send(`
    <html>
    <head>
      <title>Contact Submissions</title>
      <style>
        body { font-family: sans-serif; background:#081b29; color:#ededed; padding:30px; }
        h1 { color:#0ef; }
        table { width:100%; border-collapse: collapse; margin-top:20px; }
        th, td { border:1px solid #333; padding:10px; text-align:left; font-size:14px; }
        th { background:#051129; color:#0ef; }
        tr:nth-child(even) { background:#0d2338; }
      </style>
    </head>
    <body>
      <h1>People who contacted you (${rows.length})</h1>
      <table>
        <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Subject</th><th>Message</th><th>Received</th></tr>
        ${tableRows || "<tr><td colspan='7'>No submissions yet.</td></tr>"}
      </table>
    </body>
    </html>
  `);
});

function escapeHtml(str) {
  if (!str) return "";
  return String(str).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
  console.log(`Admin view at http://localhost:${PORT}/admin?key=${ADMIN_PASSWORD}`);
});
