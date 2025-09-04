<<<<<<< HEAD
import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(3005)
=======
import express from "express";
import dotenv from "dotenv";
import db from "./db.js";
import { JWT_PASSWORD } from "./config.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { checkAccess, userMiddleware } from "./middleware.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

async function getSheetName(sheetId) {
  const [rows] = await db.query(`SELECT name FROM sheet WHERE id = ?`, [
    sheetId,
  ]);
  if (rows.length === 0) throw new Error("Invalid sheet ID");
  return rows[0].name;
}

app.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      `INSERT INTO user (email, password) VALUES (?, ?)`,
      [email, hashedPassword]
    );

    res.status(201).json({ message: "User signed up", id: result.insertId });
  } catch (e) {
    res.status(409).json({ message: "User already exists" });
  }
});

app.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query(`SELECT * FROM user WHERE email = ?`, [
      email,
    ]);
    if (rows.length === 0)
      return res.status(403).json({ message: "User does not exist" });

    const user = rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch)
      return res.status(403).json({ message: "Incorrect credentials" });

    const [accessRows] = await db.query(
      `SELECT sheet_id FROM user_sheet_access WHERE user_id = ?`,
      [user.id]
    );

    const accessSheetIds = accessRows.map((r) => r.sheet_id);
    const token = jwt.sign({ id: user.id, accessSheetIds }, JWT_PASSWORD, {
      expiresIn: "12h",
    });

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: "Signin failed", error: err.message });
  }
});

app.get("/db/data", userMiddleware, checkAccess("sheet"), async (req, res) => {
  try {
    const sheetId = Number(req.query.sheet);
    if (!sheetId) return res.status(400).json({ message: "Missing sheet ID" });

    const sheetName = await getSheetName(sheetId);
    const [data] = await db.query(`SELECT * FROM ??`, [sheetName]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Database error", error: err.message });
  }
});

app.post("/db/insert/data", userMiddleware, async (req, res) => {
  try {
    const sheetId = Number(req.query.sheet);
    const { row } = req.body;
    if (!sheetId) return res.status(400).json({ message: "Missing sheet ID" });
    if (!row) return res.status(400).json({ message: "Missing row data" });

    const sheetName = await getSheetName(sheetId);
    const [result] = await db.query(`INSERT INTO ?? SET ?`, [sheetName, row]);

    const [rows] = await db.query(`SELECT * FROM ?? WHERE id = ?`, [
      sheetName,
      result.insertId,
    ]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Insert failed", error: err.message });
  }
});

app.delete("/db/delete/data/:id", userMiddleware, async (req, res) => {
  try {
    const sheetId = Number(req.query.sheet);
    const { id } = req.params;
    if (!sheetId) return res.status(400).json({ message: "Missing sheet ID" });

    const sheetName = await getSheetName(sheetId);
    const [result] = await db.query(`DELETE FROM ?? WHERE id = ?`, [
      sheetName,
      id,
    ]);

    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Record not found" });

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
});

app.put("/db/update/data/:id", userMiddleware, async (req, res) => {
  try {
    const sheetId = Number(req.query.sheet);
    const { id } = req.params;
    const { row } = req.body;
    if (!sheetId) return res.status(400).json({ message: "Missing sheet ID" });

    const sheetName = await getSheetName(sheetId);
    const [result] = await db.query(`UPDATE ?? SET ? WHERE id = ?`, [
      sheetName,
      row,
      id,
    ]);

    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Record not found" });

    const [rows] = await db.query(`SELECT * FROM ?? WHERE id = ?`, [
      sheetName,
      id,
    ]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Update failed", error: err.message });
  }
});

app.post("/db/import", userMiddleware, async (req, res) => {
  try {
    const sheetId = Number(req.query.sheet);
    const { rows } = req.body;
    if (!sheetId) return res.status(400).json({ message: "Missing sheet ID" });
    if (!rows?.length)
      return res.status(400).json({ message: "No rows provided" });

    const sheetName = await getSheetName(sheetId);
    const insertedRows = [];

    for (const row of rows) {
      const [result] = await db.query(`INSERT INTO ?? SET ?`, [sheetName, row]);
      insertedRows.push({ id: result.insertId, ...row });
    }

    res.status(201).json({ success: true, rows: insertedRows });
  } catch (err) {
    res.status(500).json({ message: "Import failed", error: err.message });
  }
});

app.get("/db/sheets", userMiddleware, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT s.id, s.name
       FROM sheet s
       JOIN user_sheet_access usa ON s.id = usa.sheet_id
       WHERE usa.user_id = ?
       ORDER BY s.name ASC`,
      [req.userId]
    );

    res.json(rows);
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({ error: "Database error" });
  }
});


app.listen(PORT, () => {
  console.log(`✅ App running on port ${PORT}`);
});
>>>>>>> 812bb71 (final commit)
