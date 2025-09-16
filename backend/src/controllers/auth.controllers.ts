import bcrypt from "bcrypt";
import db from "../config/database.conf.ts";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import jwt from "jsonwebtoken";
import tokenSender from "../config/tokenSender.ts";

// email validation
const validateEmail = (email: string) => {
  return email.match(
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  );
};

export class authController {
  static async register(req: any, res: any) {
    try {
      const { name, email } = req.body;

      // input validation
      if (!name || !email) {
        return res.status(400).json({
          success: false,
          message: "Name and Email are required.",
        });
      }

      const trimmedName = name.trim();
      const trimmedEmail = email.toLowerCase().trim();

      if (!trimmedEmail || !trimmedEmail) {
        return res.status(400).json({
          success: false,
          message: "Name and Email cant be empty",
        });
      }

      if (!validateEmail(trimmedEmail)) {
        return res.status(400).json({
          success: false,
          message: "Invalid email format",
        });
      }

      const insertQuery = `insert into users (name, email, status) values (?, ?, ?)`;

      // promise database insert
      const insertResults = await new Promise<ResultSetHeader>(
        (resolve, reject) => {
          db.query<ResultSetHeader>(
            insertQuery,
            [trimmedName, trimmedEmail, "unverified"],
            (err, results) => {
              if (err) reject(err);
              else resolve(results);
            },
          );
        },
      );

      if (insertResults.affectedRows === 0) {
        return res.status(500).json({
          success: false,
          message: "Failed to register user",
        });
      }
      // send email
      try {
        await tokenSender.sendEmail(email);

        return res.status(200).json({
          success: true,
          message: `User successfully registered. Please check email inbox`,
        });
      } catch (emailError) {
        console.error(`error sending email: ${emailError}`);
        res.status(500).json({
          success: false,
          message: `error sending verification email: ${emailError}`,
        });
      }
    } catch (error: any) {
      console.error(`registration error: ${error}`);

      if (error.code == "ER_DUP_ENTRY") {
        res.status(409).json({
          success: false,
          message: "An account with this email aready exists",
        });
      }

      if (error.code && error.code.startsWith("ER_")) {
        return res.status(500).json({
          success: false,
          message: "Databse error occured",
        });
      }

      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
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

      const token = jwt.sign();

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
