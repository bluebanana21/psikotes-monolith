// server/index.ts or src/server.ts
import express, { type Request, type Response } from "express";
import cors from "cors";
import path from "path";
import initializeDatabase from "../database/db.create.ts";
import insertUsers from "../database/db.user.create.ts";
import authRouter from "../routes/authRoutes.ts";
import surveyRouter from "../routes/surveyRoutes.ts";
import answerRouter from "../routes/answerRoutes.ts";
import jwt from "jsonwebtoken";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../build")));
}

app.use("/api", [authRouter, surveyRouter, answerRouter]);

app.get("/api/health", (req: Request, res: Response) => {
  res.json({
    message: "Welcome to Node.js + TypeScript API",
    status: "healthy",
  });
});

app.get('/verify/:token', (req, res)=> {
  const {token} = req.params;

  jwt.verify(token, 'ourSecretKey', function(err, decoded) {
    if (err) {
      console.log(err);
      res.send("email validation failed, link is possibly invalid or expired");
    } else {
      res.send("Email verified succesfully");
    }
  });
});

if (process.env.NODE_ENV === "production") {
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

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
