import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import { Html, render } from "react-email";
import VerifyEmail from "./verifyEmail.js";
import OtpMail from "./OTPMail.js";
import "dotenv";
import { validatedJWT } from "../server/index.js";
import AdminInvite from "./adminInvite.js";
import crypto from "node:crypto";
import { dbUserService } from "../services/database/db.user.service.js";

export class tokenSender {
  static async sendEmail(
    name: string,
    hashedPass: string,
    email: string,
    role: string,
    position?: string,
  ): Promise<void> {
    console.info("sending email to:", email);

    console.info("host: ", process.env.MAIL_HOST);
    console.info("port: ", process.env.MAIL_PORT);
    console.info("user: ", process.env.SMTP_USER);
    console.info("pass: ", process.env.SMTP_PASS);

    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: Number(process.env.MAIL_PORT),
      secure: false,
      // requireTLS: true,
      logger: true,
      debug: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    let token: any;

    const user: any = await dbUserService.getUserByEmail(email);

    if (role == "super_admin") {
      token = crypto.randomBytes(32).toString("hex");

      const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
      await dbUserService.saveTokenHash(user.id, tokenHash);
    } else {
      const assignedModules = [1, 2];
      token = jwt.sign(
        { email: email, role: role, assignedModules: assignedModules },
        hashedPass,
        { expiresIn: "24h" },
      );
    }

    console.info("created JWT...");
    let emailHtml;

    console.log(`------- ${role} -------`);
    if (role == "super_admin") {
      emailHtml = await render(
        <AdminInvite verifyUrl={token} name={name} email={email} role={role} />,
      );
    } else {
      if (!position) {
        throw new Error("Position not found");
      }
      emailHtml = await render(
        <VerifyEmail
          verifyUrl={token}
          name={name}
          email={email}
          role={role}
          position={position}
        />,
      );
    }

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
    } catch (error) {
      console.error("Failed to send email:", error);
      throw error;
    }
  }

  static async sendOTPMail(email: string, otp: number) {
    console.info("sending OTP to", email);

    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: Number(process.env.MAIL_PORT),
      secure: false,
      requireTLS: true,
      logger: true,
      debug: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const emailHtml = await render(<OtpMail otp={otp} />);

    const mailConfiguration = {
      from: process.env.SMTP_USER || '"Persada" <no-reply@persada.com>',
      to: email,
      subject: "OTP request",
      html: emailHtml,
    };

    try {
      const info = await transporter.sendMail(mailConfiguration);
      console.log(info);
    } catch (error) {
      console.error("Failed to send email: ", error);
    }
  }
}

export default tokenSender;
