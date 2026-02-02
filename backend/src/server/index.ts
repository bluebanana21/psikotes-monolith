import express, { type Request, type Response } from "express";
import cors from "cors";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";
import insertUsers from "../database/db.user.create.ts";
import authRouter from "../routes/authRoutes.ts";
import surveyRouter from "../routes/surveyRoutes.ts";
import answerRouter from "../routes/answerRoutes.ts";
import jwt from "jsonwebtoken";
import db, { legacyQuery } from "../config/database.conf.ts";
import kostickRouter from "../routes/kostickRoutes.ts";
import path from "path";
import CIFTRouter from "../routes/CIFTRoutes.ts";
import userRouter from "../routes/userRoutes.ts";
import { authController } from "../controllers/auth.controllers.ts";

const app = express();
const PORT = process.env.PORT;

// Create HTTP server
const server = createServer(app);

// Create WebSocket server
const wss = new WebSocketServer({ server });

// Store connected WS clients
const clients = new Set<WebSocket>();

// Get the directory of the current module
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Uploads path relative to this file (backend/src/server/index.ts)
const uploadsPath = path.join(__dirname, "..", "uploads");
console.log("Server directory (__dirname):", __dirname);
console.log("Uploads directory path:", uploadsPath);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Source - https://stackoverflow.com/a/19965089
// Posted by Samuel Bolduc, modified by community. See post 'Timeline' for change history
// Retrieved 2026-02-01, License - CC BY-SA 4.0

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb" }));

app.use("/uploads", express.static(uploadsPath));

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../build")));
}

app.use("/api", [
  authRouter,
  surveyRouter,
  answerRouter,
  kostickRouter,
  CIFTRouter,
  userRouter,
]);

app.get("/api/health", (req: Request, res: Response) => {
  res.json({
    message: "Welcome to Node.js + TypeScript API",
    status: "healthy",
  });
});

app.get("/verify/:token/:email", (req, res) => {
  const token = req.params.token;
  const decoded: any = jwt.decode(token);
  if (!decoded) {
    return res.status(400).json({
      success: false,
      message: `invalid token`,
    });
  }
  const email = decoded["email"];
  jwt.verify(token, "ourSecretKey", function (err, decoded) {
    if (err) {
      console.log(err);
      res.send("email validation failed, link is possibly invalid or expired");
    } else {
      const query = `update users set status='verified' where email = ?`;
      legacyQuery(query, email, (err: any, res: any) => {
        if (err) throw err;
      });
      return res.send("Email verified succesfully");
    }
  });
});

// WebSocket connection handler
wss.on("connection", (ws: WebSocket) => {
  console.log("New WebSocket client connected");
  clients.add(ws);

  ws.on("message", async (message: string) => {
    try {
      const data = JSON.parse(message.toString());
    } catch (error) {
      console.error("Error handling WebSocket message:", error);
    }
  });

  ws.on("close", () => {
    console.log("WebSocket client disconnected");
    clients.delete(ws);
  });

  ws.on("error", (error) => {
    console.error("WebSocket error:", error);
    clients.delete(ws);
  });
});

// Function to broadcast updates to all connected clients
export function broadcastUpdate(type: string, payload: any) {
  const message = JSON.stringify({ type, payload });

  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../build")));
  app.get("*", (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, "../build", "index.html"));
  });
}

// clean up OTP's every hour
setInterval(() => {
  authController.cleanupExpiredOTPS();
}, 3600000);

async function startServer() {
  try {
    console.log("Initializing database...");
    insertUsers;
    console.log("Database initialized successfully");

    server.listen(Number(PORT), "0.0.0.0", () => {
      console.log(`Server is running at Port: ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`WebSocket server is running`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
