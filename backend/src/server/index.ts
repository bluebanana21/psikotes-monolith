import express, { type Request, type Response } from "express";
import cors from "cors";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";
import jwt from "jsonwebtoken";
import path from "path";
import { fileURLToPath } from "url";
// import { loadEnvFile } from "node:process";
import "dotenv/config";
import { insertUsers } from "../database/db.user.create.js";
import authRouter from "../routes/authRoutes.js";
import surveyRouter from "../routes/surveyRoutes.js";
import { authController } from "../controllers/auth.controllers.js";
import answerRouter from "../routes/answerRoutes.js";
import CIFTRouter from "../routes/CIFTRoutes.js";
import kostickRouter from "../routes/kostickRoutes.js";
import userRouter from "../routes/userRoutes.js";
import { legacyQuery } from "../config/database.conf.js";
import { userController } from "../controllers/user.controllers.js";
import { dbUserService } from "../services/database/db.user.service.js";

// loadEnvFile("./.env");

const app = express();
const server = createServer(app);

// Uploads path based to file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsPath = path.join(__dirname, "..", "uploads");
console.log("Server directory (__dirname):", __dirname);
console.log("Uploads directory path:", uploadsPath);

app.use(cors());

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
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

export const validatedJWT = () => {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }
  return JWT_SECRET;
};

// Check API status
app.get("/api/health", (req: Request, res: Response) => {
  res.json({
    message: "Welcome to API Server",
    status: "healthy",
  });
});

app.get("/verify/:token/:email", async (req, res) => {
  const token = req.params.token;
  const email = req.params.email;
  // Change verified JWT to stored password in database
  // Get password using email

  const user: any = await dbUserService.getUserByEmail(email);
  const password = user.password;

  const decoded: any = jwt.verify(token, password);
  console.log("decoded token: ", decoded);

  if (!decoded) {
    return res.status(400).json({
      success: false,
      message: `invalid token`,
    });
  }

  jwt.verify(token, password, function (err: any, decoded: any) {
    if (err) {
      console.log(err);
      res.send("email validation failed, link is possibly invalid or expired");
      if (err.name == "TokenExpiredError") {
        return res.status(401).json({
          message: "verification link has expired",
        });
      }
    } else {
      const query = `update users set status='verified' where email = ?`;
      legacyQuery(query, email, (err: any, res: any) => {
        if (err) throw err;
      });
      return res.send("Email verified succesfully");
    }
  });
});

// Create WebSocket server
const wss = new WebSocketServer({ server, path: "/ws" });
const clients = new Set<WebSocket>();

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

// Clean up OTP
setInterval(() => {
  authController.cleanupExpiredOTPS();
}, 3600000); // 1 hour

const PORT = process.env.PORT;

async function startServer() {
  try {
    console.log("Initializing database...");
    insertUsers();
    console.log("Database initialized successfully");

    server.listen(Number(PORT), "0.0.0.0", () => {
      console.log(`Server running at Port: ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`WebSocket server is running`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
