import bcrypt from "bcrypt";
import db from "../config/database.conf.ts";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import jwt from "jsonwebtoken";
import tokenSender from "../config/tokenSender.ts";
import { resolve } from "path";
import { databaseService } from "../services/database.service.ts";

// email validation
const validateEmail = (email: string) => {
  return email.match(
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  );
};

// password requirements
const validatePassword = (password: string) => {
  return /^(.{0,7}|[^0-9]*|[^A-Z]*|[^a-z]*|[a-zA-Z0-9]*)$/.test(password);
};
// Password must contain a minimum eight characters, at least one uppercase and lowercase letter and, one number and one special character

export class authController {
  static async register(req: any, res: any) {
    try {
      const { name, email, role, position } = req.body;

      // input validation
      if (!name || !email || !role || !position) {
        return res.status(400).json({
          success: false,
          message: "Name, Email and Role are required.",
        });
      }

      const trimmedName = name.trim();
      const trimmedEmail = email.toLowerCase().trim();

      if (!trimmedName || !trimmedEmail) {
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

      // send email
      try {
        await tokenSender.sendEmail(trimmedEmail);

        const insertQuery = `insert into users (name, email, role, status, positionId) values (?, ?, ?, ?, ?)`;

        // promise database insert
        const insertResults = await new Promise<ResultSetHeader>(
          (resolve, reject) => {
            db.query<ResultSetHeader>(
              insertQuery,
              [trimmedName, trimmedEmail, role, "unverified", position],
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

        return res.status(200).json({
          success: true,
          message: `User successfully registered. Please check email inbox`,
        });
      } catch (emailError) {
        console.error(`error sending email: ${emailError}`);
        return res.status(500).json({
          success: false,
          message: `error sending verification email: ${emailError}`,
        });
      }
    } catch (error: any) {
      console.error(`registration error: ${error}`);
      console.info(error.code);
      if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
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

  static async sendEmail(req: any, res: any) {
    try {
      const { userId } = req.params;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: `bad request, userId is required`,
        });
      }

      const query = `select * from users where id = ?`;

      const results = await new Promise<RowDataPacket[]>((resolve, reject) => {
        db.query<RowDataPacket[]>(query, [userId], (err, results) => {
          if (err) reject(err);
          else resolve(results);
        });
      });

      // check if user exists in database
      if (results.length === 0) {
        return res.status(401).json({
          success: false,
          message: "invalid credentials",
        });
      }

      const user = results[0] as RowDataPacket & {
        password: string;
        email: string;
        status: string;
        role: string;
        position: string;
      };

      // check user verification
      if (user.status === "verified") {
        return res.status(403).json({
          success: false,
          message: "Account is already verified.",
        });
      }

      try {
        await tokenSender.sendEmail(user.email);

        return res.status(200).json({
          success: true,
          message: `successfully sent email`,
        });
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: `Failed to send email ${error}`,
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Failed to send email ${error}`,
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
          message: "invalid credentials",
        });
      }

      const user = results[0] as RowDataPacket & {
        password: string;
        email: string;
        status: string;
        role: string;
      };

      // check if password exists in database
      if (!user.password) {
        console.error(`User ${user.email} has null password`);
        return res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }

      // check user verification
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

      // JWT creation
      const token = jwt.sign(
        {
          userId: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET || "ourSecretKey",
        {
          expiresIn: "24h",
        },
      );

      console.log(`successful login for user: ${user.email}`);
      return res.status(200).json({
        success: true,

        message: "login successful",
        token: token,
        user: {
          email: user.email,
          status: user.status,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({
        success: false,
        message: "internal server error",
      });
    }
  }

  static async logout(req: any, res: any) {
    try {
      return res.status(200).json({
        success: true,
        message: `successfully logged out`,
      });
    } catch (error) {
      console.log(`Error in logout controller: ${error}`);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }

  static async changePassword(req: any, res: any) {
    try {
      const { password, email } = req.body;
      const saltRounds = 10;

      if (!password || !email) {
        return res.status(400).json({
          success: false,
          message: "password and email are required",
        });
      }

      const trimmedEmail = email.trim().toLowerCase();

      if (!trimmedEmail) {
        return res.status(400).json({
          success: false,
          message: "Email should not be empty",
        });
      }

      if (validatePassword(password)) {
        return res.status(400).json({
          success: false,
          message:
            "Password must contain a minimum eight characters, at least one uppercase and lowercase letter and, one number and one special character",
        });
      }

      const verifyQuery = `select (status) from users where email = ?`;

      const queryResults = await new Promise<RowDataPacket[]>(
        (resolve, reject) => {
          db.query<RowDataPacket[]>(
            verifyQuery,
            [trimmedEmail],
            (err, results) => {
              if (err) reject(err);
              else resolve(results);
            },
          );
        },
      );

      if (queryResults.length === 0) {
        return res.status(401).json({
          success: false,
          message: "Invalid query",
        });
      }

      const user = queryResults[0] as RowDataPacket & {
        status: string;
      };

      if (user.status == "unverified") {
        return res.status(403).json({
          success: false,
          message: "Account not verified",
        });
      }

      const query = `update users set password = ? where email = ?`;

      const hashedPass = await bcrypt.hash(password, saltRounds);

      const changePassword = await new Promise<ResultSetHeader>(
        (resolve, reject) => {
          db.query<ResultSetHeader>(
            query,
            [hashedPass, trimmedEmail],
            (err, results) => {
              if (err) reject(err);
              else resolve(results);
            },
          );
        },
      );

      if (changePassword.affectedRows === 0) {
        return res.status(500).json({
          success: false,
          message: "failed to change password",
        });
      }

      return res.status(200).json({
        success: true,
        message: "successfully changed password",
      });
    } catch (error: any) {
      console.error(`Change password error: ${error}`);

      if (error.code && error.code.startsWith("ER_")) {
        return res.status(500).json({
          success: false,
          message: "Database error occured",
        });
      }

      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  static async getUser(req: any, res: any) {
    const { userId } = req.params;
    try {
      if (userId) {
        const results = await databaseService.getUserById(userId);

        return res.status(200).json({
          success: true,
          message: "got users",
          data: results,
        });
      } else {
        const results = await databaseService.getAllUsers();

        return res.status(200).json({
          success: true,
          message: "got users",
          data: results,
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error occured: ${error}`,
      });
    }
  }

  static async userRegister(req: any, res: any) {
    try {
      const { name, password, gender, DoB, pendidikan, email } = req.body;

      if (!name || !password || !gender || !DoB || !pendidikan || !email) {
        return res.status(400).json({
          success: false,
          message: `All fields are required`,
        });
      }

      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const response = await databaseService.userRegister(
        name,
        hashedPassword,
        gender,
        DoB,
        pendidikan,
        email,
      );

      return res.status(200).json({
        success: true,
        message: `user successfully update`,
        data: response,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error: ${error}`,
      });
    }
  }

  static async createPosition(req: any, res: any) {
    try {
      const positionData = req.body;
      console.log(positionData);
      const requiredFields = [
        "GS",
        "LS",
        "IS",
        "TS",
        "VS",
        "SS",
        "RS",
        "DS",
        "CS",
        "ES",
        "NS",
        "AS",
        "PS",
        "XS",
        "BS",
        "OS",
        "ZS",
        "KS",
        "FS",
        "WS",
      ];

      const isInvalid = requiredFields.some(
        (field) => !positionData[field] || isNaN(positionData[field]),
      );

      if (isInvalid || !positionData.position) {
        return res.status(400).json({
          success: false,
          message: "Bad request lol",
        });
      }

      const position = await databaseService.createPosition(positionData);

      return res.status(201).json({
        success: true,
        message: `position successfully created`,
        data: position,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `error: ${error}`,
      });
    }
  }
}
