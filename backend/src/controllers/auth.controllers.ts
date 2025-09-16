import bcrypt from "bcrypt";
import db from "../config/database.conf.ts";
import type { RowDataPacket } from "mysql2";
import tokenSender from "../config/tokenSender.ts";

export class authController {
  static async register(req: any, res: any) {
    const { name, email } = req.body;

    try {
      const insertQuery = `insert into users (name, email, status) values (?, ?, ?)`;
      db.query(insertQuery, [name, email, "pending"], (err, result) => {
        if (err) {
          console.error(err);
          res.status(406).send(JSON.stringify("user already registered"));
        }
        console.info("user entered into database");
        tokenSender.sendEmail(email);
        res.status(201).send(JSON.stringify("user registered successfully"));
      });
    } catch (error) {
      res.status(500).send(JSON.stringify(`error registering user: ${error}`));
    }
  }

  static async login(req: any, res: any) {
    try {
      const { email, password } = req.body;

      // input validation
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required",
        });
      }

      const query = `select * from users where email = ?`;

      // promise database query to use async
      const results = await new Promise<RowDataPacket[]>((resolve, reject) => {
        db.query<RowDataPacket[]>(query, [email], (err, results) => {
          if (err) reject(err);
          else resolve(results);
        });
      });

      // check if user exists in database
      if (results.length === 0) {
        return res.status(401).json({
          success: false,
          message: "invalid credentials", // dont reveal if user exists or not
        });
      }

      const user = results[0] as RowDataPacket & {
        password: string;
        email: string;
        status: string;
      };

      // check if password exists in database
      if (!user.password) {
        console.error(`User ${user.email} has null password`);
        return res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }

      // check user verification status
      if (user.status === "unverified" || user.status === "pending") {
        return res.status(403).json({
          success: false,
          message: "Account not verified. Please check your email.",
        });
      }

      // verify password
      const isMatch = await bcrypt.compare(password, user.password);

      // successfull login
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid crdentials",
        });
      }

      console.log(`successful login for user: ${user.email}`);
      return res.status(500).json({
        success: true,
        message: "login successful",
      });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  }

  static async changePassword(req: any, res: any) {
    const { password, email } = req.body;
    const saltRounds = 10;

    const verifyQuery = `select (status) from users where email = ?`;
    db.query(verifyQuery, email, (err, results) => {
      if (err) throw err;
    });

    const query = `update users set password = ? where email = ?`;
    bcrypt.hash(password, saltRounds, (err, hashedPass) => {
      if (err) throw err;
      db.query(query, [hashedPass, email], async (err, results) => {
        if (err) throw err;
        res.status(200).send(JSON.stringify("password successfully changed"));
      });
    });
  }
}
