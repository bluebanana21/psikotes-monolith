import { Html } from "@react-email/components";

interface VerifyEmailProps {
  verifyUrl?: string;
  email: string,
  role: string
}

export function VerifyEmail({ verifyUrl, email, role }: VerifyEmailProps) {
  return (
    <Html>
      <body style={{
        margin: 0,
        padding: 0,
        background: "#ffffff",
        fontFamily: "Arial, Helvetica, sans-serif"
      }}>
        <table width="100%" cellPadding="0" cellSpacing="0" style={{ background: "#ffffff" }}>
          <tbody>
            <tr>
              <td align="center" style={{ padding: "40px 0" }}>
                <table
                  width="600"
                  cellPadding="0"
                  cellSpacing="0"
                  style={{
                    width: "100%",
                    maxWidth: "600px",
                    background: "#ffffff",
                    border: "1px solid #ebebeb",
                    borderRadius: "20px"
                  }}
                >
                  <tbody>
                    <tr>
                      <td style={{ padding: "40px" }}>
                        <img
                          src="https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/5cee42a2-06eb-47da-8de4-9263ac7a8028/9ca747ff-9a9a-479e-b59c-c44afa43f490.png"
                          width="160"
                          alt="Company Logo"
                          style={{ display: "block", marginBottom: "30px" }}
                        />

                        <h1 style={{
                          margin: "0 0 20px 0",
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "#141414"
                        }}>
                          Confirm your account
                        </h1>

                        <p style={{
                          margin: "0 0 30px 0",
                          fontSize: "15px",
                          lineHeight: "24px",
                          color: "#141414"
                        }}>
                          Please click the button below to confirm your email address and finish setting up your account. This link is valid for 10 minutes.
                        </p>

                        <a
                          href={`http://localhost:5173/user/register/${verifyUrl}/${email}/${role}`}
                          style={{
                            display: "inline-block",
                            background: "#0666eb",
                            color: "#ffffff",
                            textDecoration: "none",
                            fontSize: "16px",
                            fontWeight: "bold",
                            padding: "12px 32px",
                            borderRadius: "12px"
                          }}
                        >
                          Confirm
                        </a>

                        <hr style={{
                          border: "none",
                          borderTop: "1px solid #dfe1e4",
                          margin: "40px 0 20px 0"
                        }} />

                        <p style={{
                          margin: 0,
                          fontSize: "14px",
                          color: "#222222",
                          fontWeight: 600
                        }}>
                          Pt.Persada
                        </p>

                        <p style={{
                          margin: "5px 0 0 0",
                          fontSize: "14px",
                          color: "#b4becc"
                        }}>
                          www.persada.id
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </Html>
  );
}

export default VerifyEmail;
