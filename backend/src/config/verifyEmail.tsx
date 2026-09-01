import "dotenv/config";
import { Html } from "@react-email/components";
import React from "react";

interface VerifyEmailProps {
  verifyUrl?: string;
  name: string;
  email: string;
  role: string;
  position: string;
}

const PORT = process.env.PORT;
const URL = process.env.URL;

export function VerifyEmail({
  verifyUrl,
  name,
  email,
  role,
  position,
}: VerifyEmailProps) {
  const verifyLink = `${URL}/user/register/${verifyUrl}/${email}/${role}`;

  const spacer = (h: number) => (
    <tr>
      <td>
        <div style={{ lineHeight: `${h}px`, fontSize: "1px" }}>&nbsp;</div>
      </td>
    </tr>
  );

  return (
    <Html>
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#ffffff",
          fontFamily:
            "Inter, BlinkMacSystemFont, Segoe UI, Arial, Helvetica Neue, sans-serif",
        }}
      >
        <table width="100%" cellPadding="0" cellSpacing="0">
          <tbody>
            {spacer(70)}

            <tr>
              <td align="center">
                <table
                  width="600"
                  cellPadding="0"
                  cellSpacing="0"
                  style={{
                    background: "#ffffff",
                    border: "1px solid #CECECE",
                    borderRadius: "20px",
                    overflow: "hidden",
                  }}
                >
                  <tbody>
                    {spacer(50)}
                    <tr>
                      <td align="center">
                        <table width="200">
                          <tbody>
                            <tr>
                              <td>
                                <img
                                  src="https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/dbca7018-df39-4aa3-8972-f53ffc879e5a.png"
                                  width="200"
                                  alt="Company Logo"
                                  style={{
                                    display: "block",
                                  }}
                                />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {spacer(40)}

                    <tr>
                      <td align="center">
                        <table width="339">
                          <tbody>
                            <tr>
                              <td>
                                <h1
                                  style={{
                                    margin: "0",
                                    fontSize: "24px",
                                    fontWeight: 600,
                                    color: "#111111",
                                    letterSpacing: "-1px",
                                    textAlign: "center",
                                  }}
                                >
                                  Invitation to Psychological Assessment for{" "}
                                  {position}
                                </h1>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {spacer(40)}
                    {[
                      `Yth. Bapak/Ibu ${name},`,
                      `Dalam rangka proses seleksi karyawan di PT Personel Alih Daya Tbk (PERSADA), kami mengundang Saudara/i untuk mengikuti psychological assessment (psikotes) untuk posisi ${position}.`,
                      "Hormat kami,",
                      "Human Resources",
                    ].map((text, i) => (
                      <React.Fragment key={i}>
                        <tr key={i}>
                          <td align="center">
                            <table width="491">
                              <tbody>
                                <tr>
                                  <td>
                                    <p
                                      style={{
                                        margin: 0,
                                        fontSize: "15px",
                                        lineHeight: "22px",
                                        fontWeight: 500,
                                        letterSpacing: "-0.6px",
                                        color: "#424040",
                                        textAlign: "justify",
                                      }}
                                    >
                                      {text}
                                    </p>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                        {spacer(17)}
                      </React.Fragment>
                    ))}

                    {spacer(23)}

                    <tr>
                      <td align="center">
                        <table width="154">
                          <tbody>
                            <tr>
                              <td
                                style={{
                                  backgroundColor: "#0057FF",
                                  borderRadius: "8px",
                                  textAlign: "center",
                                }}
                              >
                                <a
                                  href={verifyLink}
                                  style={{
                                    display: "inline-block",
                                    lineHeight: "40px",
                                    backgroundColor: "#0057FF",
                                    color: "#FFFFFF",
                                    fontFamily:
                                      "Inter, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
                                    fontSize: "15px",
                                    fontWeight: 700,
                                    letterSpacing: "-0.5px",
                                    textDecoration: "none",
                                    borderRadius: "8px",
                                  }}
                                >
                                  Verify my account
                                </a>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {spacer(30)}

                    <tr>
                      <td align="center">
                        <table width="420">
                          <tbody>
                            <tr>
                              <td
                                style={{
                                  backgroundColor: "#F7F5F7",
                                  padding: "20px 30px",
                                  borderRadius: "8px",
                                  fontSize: "12px",
                                  lineHeight: "18px",
                                  color: "#767578",
                                  textAlign: "center",
                                  fontFamily:
                                    "Albert Sans, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
                                }}
                              >
                                This email message was auto-generated. Please do
                                not respond. If you need additional help, please
                                contact us below!
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {spacer(40)}

                    <tr>
                      <td
                        style={{
                          backgroundColor: "#F2F0FA",
                          padding: "20px 40px",
                        }}
                      >
                        <table width="100%">
                          <tbody>
                            <tr>
                              <td>
                                <table width="100%">
                                  <tbody>
                                    <tr>
                                      <td align="left">
                                        <img
                                          src="https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/dbca7018-df39-4aa3-8972-f53ffc879e5a.png"
                                          width="88"
                                          style={{ display: "block" }}
                                        />
                                      </td>

                                      <td align="right">
                                        {[
                                          "9376a474-5314-421b-ab97-a84be267e0a5",
                                          "809c0ef8-2199-46ff-a696-da68be63f3fb",
                                          "7be4b2a7-8c13-4024-999c-9300edc59718",
                                          "d59852ff-a8b3-4df7-ae5a-f1e4d89a630f",
                                          "6fc7d420-7048-48d0-b754-2bdfc343ecb3",
                                        ].map((id, i) => (
                                          <img
                                            key={i}
                                            src={`https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/${id}.png`}
                                            width="29"
                                            style={{
                                              marginLeft: "6px",
                                              verticalAlign: "middle",
                                            }}
                                          />
                                        ))}
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>

                            {spacer(15)}

                            <tr>
                              <td
                                style={{
                                  fontSize: "14px",
                                  lineHeight: "21px",
                                  color: "#777777",
                                  fontFamily:
                                    "Inter Tight, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
                                }}
                              >
                                Jl. Poltangan Raya No. 35 Jakarta Selatan 12530
                              </td>
                            </tr>

                            {spacer(4)}

                            <tr>
                              <td
                                style={{
                                  fontSize: "12px",
                                  lineHeight: "21px",
                                  color: "#777777",
                                  fontFamily:
                                    "Inter Tight, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
                                }}
                              >
                                Copyright © 2025 All rights reserved.
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>

            {spacer(50)}
          </tbody>
        </table>
      </body>
    </Html>
  );
}

export default VerifyEmail;
