import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../../config/db.js";

export const register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const hash = await bcrypt.hash(password, 10);

  const result = await db.query(
    "INSERT INTO users (name, email, password, role) VALUES (,,,) RETURNING id",
    [name, email, hash, role]
  );

  res.json({ success: true, userId: result.rows[0].id });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const result = await db.query("SELECT * FROM users WHERE email=", [email]);
  const user = result.rows[0];

  if (!user) return res.status(404).json({ error: "Utente non trovato" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: "Password errata" });

  const token = jwt.sign({ id: user.id, role: user.role }, "SECRETKEY");

  res.json({ token });
};
