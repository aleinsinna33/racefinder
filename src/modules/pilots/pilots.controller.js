import db from "../../config/db.js";

export const getPilots = async (req, res) => {
  const search = req.query.search || "";

  const result = await db.query(
    "SELECT id, name, category, country FROM pilots WHERE name ILIKE $1",
    ["%" + search + "%"]
  );

  res.json(result.rows);
};

export const createPilot = async (req, res) => {
  const { name, category, country, age } = req.body;

  await db.query(
    "INSERT INTO pilots (name, category, country, age) VALUES ($1,$2,$3,$4)",
    [name, category, country, age]
  );

  res.json({ success: true });
};
