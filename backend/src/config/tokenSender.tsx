import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import { Html, render } from "@react-email/components";
import VerifyEmail from "./verifyEmail";
import OtpMail from "./OTPMail";

dotenv.config();

export class tokenSender {
  static async sendEmail(
    name: string,
    email: string,
    role: string,
    position: string,
  ): Promise<void> {
    console.info("sending email to:", email);

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      requireTLS: true,
      logger: true,
      debug: true,
      auth: {
        user: process.env.SMTP_USER || "m.affanfahrozi@gmail.com",
        pass: process.env.SMTP_PASS || "lquf hequ itai rniy",
      },
    });

    const token = jwt.sign(
      { email: email, role: role },
      process.env.JWT_SECRET || "ourSecretKey",
      { expiresIn: "24h" },
    );

    console.info("created JWT...");
    const emailHtml = await render(
      <VerifyEmail
        verifyUrl={token}
        name={name}
        email={email}
        role={role}
        position={position}
      />,
    );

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
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      requireTLS: true,
      logger: true,
      debug: true,
      auth: {
        user: process.env.SMTP_USER || "m.affanfahrozi@gmail.com",
        pass: process.env.SMTP_PASS || "lquf hequ itai rniy",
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
