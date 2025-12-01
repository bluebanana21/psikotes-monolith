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
      <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirm Account</title>
</head>
<body style="margin:0; padding:0; background:#ffffff; font-family:Arial, Helvetica, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;">
    <tr>
      <td align="center" style="padding:40px 0;">

        <!-- Container -->
        <table width="600" cellpadding="0" cellspacing="0" style="
          width:100%;
          max-width:600px;
          background:#ffffff;
          border:1px solid #ebebeb;
          border-radius:20px;
        ">
          <tr>
            <td style="padding:40px;">

              <!-- Logo -->
              <img src="https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/5cee42a2-06eb-47da-8de4-9263ac7a8028/9ca747ff-9a9a-479e-b59c-c44afa43f490.png"
                   width="160"
                   style="display:block; margin-bottom:30px;" />

              <!-- Title -->
              <h1 style="
                margin:0 0 20px 0;
                font-size:24px;
                font-weight:bold;
                color:#141414;
              ">
                Confirm your account
              </h1>

              <!-- Text -->
              <p style="
                margin:0 0 30px 0;
                font-size:15px;
                line-height:24px;
                color:#141414;
              ">
                Please click the button below to confirm your email address and finish setting up your account. This link is valid for 10 minutes.
              </p>

              <!-- Button -->
              <a href="http://localhost:3005/user/register/${token}/${email}" style="
                display:inline-block;
                background:#0666eb;
                color:#ffffff;
                text-decoration:none;
                font-size:16px;
                font-weight:bold;
                padding:12px 32px;
                border-radius:12px;
              ">
                Verify email
              </a>

              <!-- Divider -->
              <hr style="border:none; border-top:1px solid #dfe1e4; margin:40px 0 20px 0;">

              <!-- Footer -->
              <p style="
                margin:0;
                font-size:14px;
                color:#222222;
                font-weight:600;
              ">
                Pt.Persada
              </p>
              <p style="
                margin:5px 0 0 0;
                font-size:14px;
                color:#b4becc;
              ">
                www.persada.id
              </p>

            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>

</body>
</html>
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
