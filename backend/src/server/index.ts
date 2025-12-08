import express, { type Request, type Response } from "express";
import cors from "cors";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";
import initializeDatabase from "../database/db.create.ts";
import insertUsers from "../database/db.user.create.ts";
import authRouter from "../routes/authRoutes.ts";
import surveyRouter from "../routes/surveyRoutes.ts";
import answerRouter from "../routes/answerRoutes.ts";
import jwt from "jsonwebtoken";
import db from "../config/database.conf.ts";
import kostickRouter from "../routes/kostickRoutes.ts";
import path from "path";
import CIFTRouter from "../routes/CIFTRoutes.ts";
import userRouter from "../routes/userRoutes.ts";

const app = express();
const PORT = process.env.PORT || 3005;

// Create HTTP server
const server = createServer(app);

// Create WebSocket server
const wss = new WebSocketServer({ server });

// Store connected clients
const clients = new Set<WebSocket>();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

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
      db.query(query, email, (err, res) => {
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

      if (data.type === "GET_INITIAL_DATA") {
        // Fetch initial data from database
        const userScoresQuery = `SELECT * FROM user_scores ORDER BY id DESC`;
        const ciftCountQuery = `SELECT COUNT(*) FROM cift_results`;
        const kostickCountQuery = `SELECT COUNT(*) FROM kostick_results`;

        db.query(userScoresQuery, (err, userScoresResult) => {
          if (err) {
            console.error("Error fetching user scores:", err);
            return;
          }

          db.query(ciftCountQuery, (err, ciftCountResult) => {
            if (err) {
              console.error("Error fetching CIFT count:", err);
              return;
            }

            db.query(kostickCountQuery, (err, kostickCountResult) => {
              if (err) {
                console.error("Error fetching Kostick count:", err);
                return;
              }

              ws.send(
                JSON.stringify({
                  type: "INITIAL_DATA",
                  payload: {
                    userScores: {
                      success: "true",
                      message: "success",
                      data: userScoresResult,
                    },
                    ciftCount: {
                      count: ciftCountResult[0],
                    },
                    kostickCount: {
                      count: kostickCountResult[0],
                    },
                  },
                }),
              );
            });
          });
        });
      }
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

// Polling function to check for updates (optional)
function pollForUpdates() {
  setInterval(() => {
    const userScoresQuery = `SELECT * FROM user_scores ORDER BY id DESC`;
    const ciftCountQuery = `SELECT COUNT(*) FROM cift_results`;
    const kostickCountQuery = `SELECT COUNT(*) FROM kostick_results`;

    db.query(userScoresQuery, (err, userScoresResult) => {
      if (!err) {
        broadcastUpdate("USER_SCORES", {
          success: "true",
          message: "success",
          data: userScoresResult,
        });
      }
    });

    db.query(ciftCountQuery, (err, ciftCountResult) => {
      if (!err) {
        broadcastUpdate("CIFT_COUNT", {
          count: ciftCountResult[0],
        });
      }
    });

    db.query(kostickCountQuery, (err, kostickCountResult) => {
      if (!err) {
        broadcastUpdate("KOSTICK_COUNT", {
          count: kostickCountResult[0],
        });
      }
    });
  }, 5000); // Poll every 5 seconds
}

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../build")));
  app.get("*", (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, "../build", "index.html"));
  });
}

async function startServer() {
  try {
    console.log("Initializing database...");
    initializeDatabase;
    insertUsers;
    console.log("Database initialized successfully");

    server.listen(Number(PORT), "0.0.0.0", () => {
      console.log(`Server is running at http://10.9.0.226:${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(`WebSocket server is running`);

      // Start polling for updates
      pollForUpdates();
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
