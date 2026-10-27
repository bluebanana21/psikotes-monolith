import { jsx as _jsx } from "react/jsx-runtime";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
// import dotenv from "dotenv";
import { Html, render } from "@react-email/components";
import VerifyEmail from "./verifyEmail";
import OtpMail from "./OTPMail";
import "dotenv/config";
// dotenv.config();
export class tokenSender {
    static async sendEmail(name, email, role, position, assignedModules) {
        console.info("sending email to:", email);
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            requireTLS: true,
            logger: true,
            debug: true,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
        const token = jwt.sign({ email: email, role: role, assignedModules: assignedModules }, String(process.env.JWT_SECRET), { expiresIn: "24h" });
        console.info("created JWT...");
        const emailHtml = await render(_jsx(VerifyEmail, { verifyUrl: token, name: name, email: email, role: role, position: position }));
        const mailConfiguration = {
            from: process.env.SMTP_USER || '"Persada" <no-reply@persada.com>',
            to: email,
            subject: "Email verification",
            html: emailHtml,
        };
        try {
            const info = await transporter.sendMail(mailConfiguration);
            console.info("Email sent successfully");
            console.info(info);
            console.info("Message ID:", info.messageId);
        }
        catch (error) {
            console.error("Failed to send email:", error);
            throw error;
        }
    }
    static async sendOTPMail(email, otp) {
        console.info("sending OTP to", email);
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            requireTLS: true,
            logger: true,
            debug: true,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
        const emailHtml = await render(_jsx(OtpMail, { otp: otp }));
        const mailConfiguration = {
            from: process.env.SMTP_USER || '"Persada" <no-reply@persada.com>',
            to: email,
            subject: "OTP request",
            html: emailHtml,
        };
        try {
            const info = await transporter.sendMail(mailConfiguration);
            console.log(info);
        }
        catch (error) {
            console.error("Failed to send email: ", error);
        }
    }
}
export default tokenSender;
