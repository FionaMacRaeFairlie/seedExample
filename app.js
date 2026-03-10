import express from "express";
import { db } from "./database.js";

const app = express();
app.use(express.json());

app.get("/items", async (req, res) => {
  const items = await db.find({});
  res.json(items);
});

app.get("/items/:id", async (req, res) => {
  const item = await db.findOne({ _id: req.params.id });
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
