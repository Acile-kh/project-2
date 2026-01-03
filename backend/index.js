import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import menuItems from "./data/menuItems.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve images from frontend folder
app.use("/images", express.static(path.join(__dirname, "../frontend/public/images")));

// API route for menu
app.get("/api/menu", (req, res) => {
  res.json(menuItems);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on http://localhost:${PORT}`));
