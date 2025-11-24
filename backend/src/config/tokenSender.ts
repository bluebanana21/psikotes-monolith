import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export class tokenSender {
  static async sendEmail(email: string, role: string): Promise<void> {
    console.info("sending email to:", email);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER || "m.affanfahrozi@gmail.com",
        pass: process.env.SMTP_PASS || "lquf hequ itai rniy",
      },
    });

    const token = jwt.sign(
      { email: email, role: role },
      process.env.JWT_SECRET || "ourSecretKey",
      { expiresIn: "10m" },
    );

    console.info("created JWT...");

    const mailConfiguration = {
      from: process.env.SMTP_USER || '"Persada" <no-reply@persada.com>',
      to: email,
      subject: "Email verification",
      html: `
      <div>
        <h2>Email Verification</h2>
        <h3>Hello! Please click the link below to verify your email address:</h3>
        <button type="button" style="padding: 5px; background-color: #0082ce; border:none; color: white; border-radius: 4px;">
        <a href="http://localhost:5173/user/register/${token}/${email}" style="text-decoration: none; color: white;">
          <h3>Verify E-mail</h3>
          </a>
        </button>
        <h3>This link will expire in 10 minutes.</h3>
        </div>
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
