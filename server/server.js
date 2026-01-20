import express from "express";
import dotenv from "dotenv";
import db from "./models/index.js";
import router from "./routes/index.route.js";
import cors from "cors";

dotenv.config();

process.on("uncaughtException", (err) => {
  console.error("[CRITICAL] Uncaught Exception:", err);
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  console.error("[CRITICAL] Unhandled Rejection:", reason);
  process.exit(1);
});

const app = express();
const PORT = process.env.PORT || 5000;

/* =========================
   CORS CONFIG
========================= */
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true); // mobile / curl
      if (!allowedOrigins.includes(origin)) {
        return callback(new Error("Not allowed by CORS"), false);
      }
      callback(null, true);
    },
    credentials: true,
  })
);

/* =========================
   BODY PARSERS
========================= */
// JSON + urlencoded for normal routes
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));


/* =========================
   ROUTES
========================= */
app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use("/api/v1", router);

/* =========================
   404 HANDLER
========================= */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

/* =========================
   ERROR HANDLER
========================= */
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* =========================
   DB CONNECT + SERVER
========================= */
(async () => {
  try {
    await db.sequelize.authenticate();
    console.info("PostgreSQL connected successfully.");

    app.listen(PORT, () => {
      console.info(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
})();