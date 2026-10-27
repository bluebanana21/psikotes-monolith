import bcrypt from "bcrypt";
import db, { legacyQuery, queryPromise } from "../config/database.conf.ts";
import jwt from "jsonwebtoken";
import tokenSender from "../config/tokenSender.tsx";
import { resolve } from "path";
import { broadcastUpdate } from "../server/index.ts";
import { dbUserService } from "../services/database/db.user.service.ts";
import { dbPositionsService } from "../services/database/db.positions.service.ts";
import "dotenv/config";
// email validation
const validateEmail = (email) => {
    return email.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
};
// password requirements
const validatePassword = (password) => {
    return /^(.{0,7}|[^0-9]*|[^A-Z]*|[^a-z]*|[a-zA-Z0-9]*)$/.test(password);
};
// Password must contain a minimum eight characters, at least one uppercase and lowercase letter and, one number and one special character
var regExp = /[a-zA-Z]/g;
export class authController {
    static async register(req, res) {
        try {
            const { name, email, role, clientId, positionId, assignedModules } = req.body;
            // input validation
            if (!name ||
                !email ||
                !role ||
                !positionId ||
                !clientId ||
                !assignedModules) {
                return res.status(400).json({
                    success: false,
                    message: "Name, Email, Role, PositionId, clientId and assigned modules are required.",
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
            const position = await dbPositionsService.getPositionById(positionId);
            const positionName = position.positionName;
            // send email
            try {
                await tokenSender.sendEmail(name, trimmedEmail, role, positionName, assignedModules);
                const insertQuery = `insert into users (name, email, role, status, positionId, clientId, profileImage) values (?, ?, ?, ?, ?, ?, ?)`;
                const insertResults = await new Promise((resolve, reject) => {
                    legacyQuery(insertQuery, [
                        trimmedName,
                        trimmedEmail,
                        role,
                        "unverified",
                        positionId,
                        clientId,
                        "https://placehold.co/100x100",
                    ], (err, results) => {
                        if (err)
                            reject(err);
                        else
                            resolve(results);
                    });
                });
                if (insertResults.affectedRows === 0) {
                    return res.status(500).json({
                        success: false,
                        message: "Failed to register user",
                    });
                }
                const allUsers = await dbUserService.getAllUsers();
                broadcastUpdate("USERS_UPDATED", {
                    success: true,
                    message: "users updated",
                    data: allUsers,
                });
                return res.status(200).json({
                    success: true,
                    message: `User successfully registered.`,
                });
            }
            catch (emailError) {
                console.error(`error sending email: ${emailError}`);
                return res.status(500).json({
                    success: false,
                    message: `error sending verification email: ${emailError}`,
                });
            }
        }
        catch (error) {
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
    static async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "Email and password are required",
                });
            }
            const query = `select * from users where email = ?`;
            const results = await new Promise((resolve, reject) => {
                legacyQuery(query, [email], (err, results) => {
                    if (err)
                        reject(err);
                    else
                        resolve(results);
                });
            });
            // check if user exists in database
            if (results.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: "invalid credentials",
                });
            }
            const user = results[0];
            if (user.violations == 2) {
                console.warn("User has accumulated too many violations");
                return res.status(403).json({
                    success: false,
                    message: "User has accumulated too many violations",
                });
            }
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
            let token;
            if (user.role == "user") {
                token = jwt.sign({
                    userId: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    modul1Auth: user.modul1Auth,
                    modul2Auth: user.modul2Auth,
                }, process.env.JWT_SECRET, {
                    expiresIn: "24h",
                });
            }
            else {
                token = jwt.sign({
                    userId: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                }, process.env.JWT_SECRET, {
                    expiresIn: "24h",
                });
            }
            if (!token) {
                return res.status(500).json({
                    success: false,
                    message: "Token uninitialized",
                });
            }
            console.log(`successful login for user: ${user.email}`);
            return res.status(200).json({
                success: true,
                message: "login successful",
                token: token,
                user: {
                    id: user.id,
                    email: user.email,
                    status: user.status,
                    role: user.role,
                    modul1Auth: user.modul1Auth,
                    modul2Auth: user.modul2Auth,
                },
            });
        }
        catch (error) {
            console.error("Login error:", error);
            return res.status(500).json({
                success: false,
                message: "internal server error",
            });
        }
    }
    static async logout(req, res) {
        try {
            return res.status(200).json({
                success: true,
                message: `successfully logged out`,
            });
        }
        catch (error) {
            console.log(`Error in logout controller: ${error}`);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }
    static async sendOTPMail(req, res) {
        try {
            const { email } = req.body;
            if (!email) {
                return res.status(400).json({
                    success: false,
                    message: "Bad request, email required",
                });
            }
            const trimmedMail = email.trim();
            const user = await queryPromise(`Select id, status from users where email = ?`, [trimmedMail]);
            if (user.length == 0) {
                return res.status(400).json({
                    success: false,
                    message: "email not found",
                });
            }
            if (user.status != "verified") {
                return res.status(400).json({
                    success: false,
                    message: "email unverified",
                });
            }
            console.log("user data is ", user);
            const otp = Math.floor(100000 + Math.random() * 900000);
            console.log(`OTP ${otp} generated for ${email}`);
            await queryPromise(`delete from otpCodes where email=?`, [trimmedMail]);
            const expiresAt = new Date(Date.now() + 60000);
            await queryPromise("insert into otpCodes (email, otpCode, expires_at) values (?, ?, ?)", [trimmedMail, otp.toString(), expiresAt]);
            const response = await tokenSender.sendOTPMail(trimmedMail, otp);
            return res.status(200).json({
                success: true,
                message: "sent OTP",
                data: response,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: "Internal server error, Error occured:" + error,
            });
        }
    }
    static async verifyOTP(req, res) {
        try {
            const { email, otpCode } = req.body;
            console.log(`Body request is `, req.body);
            if (!email || !otpCode) {
                return res.status(400).json({
                    success: false,
                    message: "Email and OTP code required",
                });
            }
            const trimmedEmail = email.trim().toLowerCase();
            const otpRecord = await queryPromise("select * from otpCodes where email = ? and otpCode = ? and expires_at > NOW() and is_verified = false order by created_at desc limit 1", [trimmedEmail, otpCode]);
            if (otpRecord.length == 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid or expired OTP",
                });
            }
            console.info("OTP ID in records is ", otpRecord[0].id);
            await queryPromise("update otpCodes set is_verified = true where id = ?", [otpRecord[0].id]);
            return res.status(200).json({
                success: true,
                message: "OTP verified successfully",
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `Internal server error, Error occured: ${error}`,
            });
        }
    }
    static async changePassword(req, res) {
        try {
            const { email, password } = req.body;
            const saltRounds = 10;
            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "password and email are required",
                });
            }
            const trimmedEmail = email.trim().toLowerCase();
            if (!validatePassword(password)) {
                return res.status(400).json({
                    success: false,
                    message: "Password must contain a minimum eight characters, at least one uppercase and lowercase letter and, one number and one special character",
                });
            }
            const verifiedOTP = await queryPromise("select * from otpCodes where email = ? and is_verified = true and expires_at > NOW() order by created_at desc limit 1", [trimmedEmail]);
            if (verifiedOTP.length == 0) {
                return res.status(403).json({
                    success: false,
                    message: "Please verify OTP first",
                });
            }
            const verifyQuery = `select (status) from users where email = ?`;
            const queryResults = await new Promise((resolve, reject) => {
                legacyQuery(verifyQuery, [trimmedEmail], (err, results) => {
                    if (err)
                        reject(err);
                    else
                        resolve(results);
                });
            });
            if (queryResults.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid query",
                });
            }
            const user = queryResults[0];
            if (user.status == "unverified") {
                return res.status(403).json({
                    success: false,
                    message: "Account not verified",
                });
            }
            const query = `update users set password = ? where email = ?`;
            const hashedPass = await bcrypt.hash(password, saltRounds);
            const changePassword = await queryPromise(query, [
                hashedPass,
                trimmedEmail,
            ]);
            if (changePassword.affectedRows === 0) {
                return res.status(400).json({
                    success: false,
                    message: "Failed to change password",
                });
            }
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
        }
        catch (error) {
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
    static async cleanupExpiredOTPS() {
        try {
            await queryPromise("delete from otpCodes where expires_at < NOW()");
            console.log("Expired OTPs cleaned up");
        }
        catch (error) {
            console.error("Error cleaning up OTPs: ", error);
        }
    }
}
