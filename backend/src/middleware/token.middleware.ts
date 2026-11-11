import jwt from "jsonwebtoken";
import "dotenv";
import { validatedJWT } from "../server/index.js";

const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Token required",
    });
  }

  jwt.verify(token, validatedJWT(), (err: any, user: any) => {
    if (err) {
      return res.status(403).json({
        message: `Invalid or expired token2: ${err}`,
        secret: validatedJWT(),
      });
    }

    req.user = user;
    next();
  });
};

export default authenticateToken;
