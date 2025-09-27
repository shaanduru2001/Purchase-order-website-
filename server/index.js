import express from "express";
import fs from "fs-extra";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// File paths
const vendorsFile = "./data/vendors.json";
const itemsFile = "./data/items.json";
const poFile = "./data/purchaseOrders.json";

// Utility: read JSON
async function readJSON(file) {
  const data = await fs.readFile(file, "utf-8");
  return JSON.parse(data);
}

// Utility: write JSON
async function writeJSON(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2));
}

// ✅ Vendors API
app.get("/vendors", async (req, res) => {
  res.json(await readJSON(vendorsFile));
});

app.post("/vendors", async (req, res) => {
  const vendors = await readJSON(vendorsFile);
  vendors.push(req.body);
  await writeJSON(vendorsFile, vendors);
  res.json({ message: "Vendor added!" });
});

// ✅ Items API
app.get("/items", async (req, res) => {
  res.json(await readJSON(itemsFile));
});

app.post("/items", async (req, res) => {
  const items = await readJSON(itemsFile);
  items.push(req.body);
  await writeJSON(itemsFile, items);
  res.json({ message: "Item added!" });
});

// ✅ Purchase Orders API
app.get("/purchase-orders", async (req, res) => {
  res.json(await readJSON(poFile));
});

app.post("/purchase-orders", async (req, res) => {
  const pos = await readJSON(poFile);
  pos.push(req.body);
  await writeJSON(poFile, pos);
  res.json({ message: "PO created!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});