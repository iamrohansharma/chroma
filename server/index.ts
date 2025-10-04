import express, { Request, Response, NextFunction } from "express";
import path from "path";
import { fileURLToPath } from "url";
import assessmentsRouter from "./routes/assessments";
import frameworksRouter from "./routes/frameworks";
import actionItemsRouter from "./routes/actionItems";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/assessments", assessmentsRouter);
app.use("/api/frameworks", frameworksRouter);
app.use("/api/action-items", actionItemsRouter);

// Health check endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Serve static files in production
if (process.env.NODE_ENV === "production") {
  const publicPath = path.join(__dirname, "public");
  app.use(express.static(publicPath));
  
  app.get("*", (req: Request, res: Response) => {
    res.sendFile(path.join(publicPath, "index.html"));
  });
}

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Error:", err);
  res.status(500).json({
    error: "Internal server error",
    message: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║              ConformityXAI Server                            ║
║         AI Compliance Assessment Platform                    ║
║                                                              ║
║  Server running on port ${PORT}                                  ║
║  Environment: ${process.env.NODE_ENV || "development"}                           ║
║                                                              ║
║  API Endpoints:                                              ║
║    GET  /api/health                                          ║
║    GET  /api/frameworks                                      ║
║    GET  /api/assessments                                     ║
║    GET  /api/action-items                                    ║
║                                                              ║
║  Proprietary Algorithms:                                     ║
║    • Automated Export Liability Index™                       ║
║    • Statutory Civic Penalty Exposure™                       ║
║    • Criminal Liability Probability                          ║
║                                                              ║
║  © 2024 ZenoLabs.AI - Rohan Sharma                          ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
  `);
}).on("error", (err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
