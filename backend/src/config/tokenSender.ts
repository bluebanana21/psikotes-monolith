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
      <table style="background-color:#f1f5f9; width:100%;" cellpadding="0" cellspacing="0" role="none">
  <tr>
    <td>&zwj;</td>

    <td style="background-color:#ffffff; max-width:600px; width:100%;">
      <table style="width:100%;" cellpadding="0" cellspacing="0" role="none">
        <tr>
          <td style="padding:0 24px; text-align:center;">

            <!-- Spacer -->
            <div style="line-height:44px;">&zwj;</div>

            <div>
              <h2 style="
                margin:0;
                font-size:30px;
                line-height:36px;
                font-weight:500;
                color:#030712;
              ">
                Confirm your email
              </h2>
            </div>

            <!-- Spacer -->
            <div style="line-height:24px;">&zwj;</div>

            <p style="
              margin:0;
              font-size:16px;
              line-height:24px;
              font-weight:300;
              color:#4b5563;
            ">
              We created a personal account for you. Please confirm your e-mail address and use our service to the maximum
            </p>

            <!-- Spacer -->
            <div style="line-height:36px;">&zwj;</div>

            <div>
              <a href="http://localhost:5173/user/register/${token}/${email}"
                style="
                  display:inline-block;
                  text-align:center;
                  text-decoration:none;
                  font-size:16px;
                  font-weight:500;
                  border-radius:8px;
                  color:#f8fafc;
                  background-color:#4f46e5;
                  padding:10px 22px;
                  line-height:24px;
                "
              >
                Activate account
              </a>
            </div>

          </td>
        </tr>
      </table>
    </td>

    <td>&zwj;</td>
  </tr>
</table>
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
