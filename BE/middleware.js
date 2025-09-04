import jwt from "jsonwebtoken";
import { JWT_PASSWORD } from "./config.js";
import db from "./db.js";

export const userMiddleware = async (req, res, next) => {
  const header = req.headers["authorization"];
  if (!header) {
    return res.status(401).json({ message: "Authorization token missing" });
  }

  const token = header.startsWith("Bearer ") ? header.slice(7) : header;

  try {
    const decoded = jwt.verify(token, JWT_PASSWORD);

    req.userId = decoded.id;
    req.accessSheetIds = decoded.accessSheetIds || [];

    const [accessRows] = await db.query(
      `SELECT sheet_id FROM user_sheet_access WHERE user_id = ?`,
      [req.userId]
    );
    req.accessSheetIds = accessRows.map(r => r.sheet_id);

    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

export const checkAccess = () => (req, res, next) => {
  const sheetId = Number(req.query.sheet);

  if (!sheetId) {
    return res.status(400).json({ message: "Missing sheet ID" });
  }

  if (!req.accessSheetIds.includes(sheetId)) {
    return res.status(403).json({ message: "Access denied to this sheet" });
  }

  next();
};
