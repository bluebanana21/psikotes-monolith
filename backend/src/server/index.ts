import express, { type Request, type Response } from "express";
import cors from "cors";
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
import { userController } from "../controllers/user.controllers.ts";
import { databaseService } from "../services/database.service.ts";

const app = express();
const PORT = process.env.PORT || 3005;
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

    app.listen(Number(PORT), "0.0.0.0", () => {
      console.log(`Server is running at http://10.9.0.226:${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
