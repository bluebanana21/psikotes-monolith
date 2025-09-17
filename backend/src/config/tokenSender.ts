import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export class tokenSender {
  static async sendEmail(email: string): Promise<void> {
    console.info("sending email to:", email);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER || "m.affanfahrozi@gmail.com",
        pass: process.env.SMTP_PASS || "lquf hequ itai rniy",
      },
    });

    const token = jwt.sign(
      { email: email },
      process.env.JWT_SECRET || "ourSecretKey",
      { expiresIn: "10m" },
    );

    console.info("created JWT...");

    const mailConfiguration = {
      from: process.env.SMTP_USER || '"Persada" <no-reply@persada.com>',
      to: email,
      subject: "Email verification",
      html: `
        <h2>Email Verification</h2>
        <p>Hello! Please click the link below to verify your email address:</p>
        <button type="button">
        <a href="http://localhost:3000/verify/${token}/${email}">Verify Email</a>
        </button>
        <p>This link will expire in 10 minutes.</p>
      `,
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
}

export default tokenSender;
