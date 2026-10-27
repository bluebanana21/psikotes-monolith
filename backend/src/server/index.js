import express, {} from "express";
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
import { fileURLToPath } from "url";
// import { loadEnvFile } from "node:process";
import "dotenv/config";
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
// Check API status
app.get("/api/health", (req, res) => {
    res.json({
        message: "Welcome to API Server",
        status: "healthy",
    });
});
app.get("/verify/:token/:email", (req, res) => {
    const token = req.params.token;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decoded token: ", decoded);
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
            if (err.name == "TokenExpiredError") {
                return res.status(401).json({
                    message: "verification link has expired",
                });
            }
        }
        else {
            const query = `update users set status='verified' where email = ?`;
            legacyQuery(query, email, (err, res) => {
                if (err)
                    throw err;
            });
            return res.send("Email verified succesfully");
        }
    });
});
// Create WebSocket server
const wss = new WebSocketServer({ server, path: "/ws" });
const clients = new Set();
// WebSocket connection handler
wss.on("connection", (ws) => {
    console.log("New WebSocket client connected");
    clients.add(ws);
    ws.on("message", async (message) => {
        try {
            const data = JSON.parse(message.toString());
        }
        catch (error) {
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
export function broadcastUpdate(type, payload) {
    const message = JSON.stringify({ type, payload });
    clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
}
if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../build")));
    app.get("*", (req, res) => {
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
        insertUsers;
        console.log("Database initialized successfully");
        server.listen(Number(PORT), "0.0.0.0", () => {
            console.log(`Server running at Port: ${PORT}`);
            console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
            console.log(`WebSocket server is running`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}
startServer();
