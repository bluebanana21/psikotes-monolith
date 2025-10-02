import jwt from "jsonwebtoken";

const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  

  if (!token) {
    return res.status(401).json({
      message: "Token required",
    });
  }

  jwt.verify(
    token,
    process.env.JWT_SECRET! || "ourSecretKey",
    (err: any, user: any) => {
      if (err) {
        return res.status(403).json({
          message: "Invalid or expired token",
        });
      }

      req.user = user;
      next();
    },
  );
};

export default authenticateToken;
