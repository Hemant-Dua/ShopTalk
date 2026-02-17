import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

import commandRoutes from "./routes/command.routes.js";
import { loadProductLookup } from "./data/productLookup.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// API routes
app.use("/api", commandRoutes);

// ESM dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Static frontend
app.use(express.static(path.join(__dirname, "../public")));

// Start server
async function startServer() {
  try {
    await loadProductLookup();
    console.log("Product lookup loaded");

    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to load product lookup:", err);
    process.exit(1);
  }
}

startServer();
