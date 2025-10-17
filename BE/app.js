import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import { connectDB } from "./config/db.js";

// * Import Routes
import todoRoutes from "./routes/todo.route.js";

// * ESM __Dirname polyfill
import { dirname, resolve as pathResolve } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// * Load env variables
dotenv.config({ path: pathResolve(__dirname, "./.env") });

// * App Initialization
const app = express();
const PORT = process.env.APP_PORT || 5000;

// * Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  })
);

app.use("/api/todos", todoRoutes);

// * Serve static assets in production
if (process.env.NODE_ENV === "production") {
  const frontendBuildPath = pathResolve(__dirname, "../FE/dist");

  // Serve static files from React build
  app.use(express.static(frontendBuildPath));

  // Handle React routing - return all requests to React app
  app.get("*", (req, res) => {
    res.sendFile(pathResolve(frontendBuildPath, "index.html"));
  });
}

app
  .listen(PORT, () => {
    connectDB();
    console.log(`Server is running on http://localhost:${PORT}`);
  })
  .on("error", (error) => {
    console.error("Error occurred:", error);
  });
