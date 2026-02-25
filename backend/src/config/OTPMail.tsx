import { Html } from "@react-email/components";

interface OTPMailProps {
  otp?: number;
}

export function OtpMail({ otp }: OTPMailProps) {
  return (
    <Html>
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#FFFFFF",
          fontFamily:
            "Roboto, BlinkMacSystemFont, Segoe UI, Helvetica Neue, Arial, sans-serif",
        }}
      >
        <table width="100%" cellPadding={0} cellSpacing={0}>
          <tbody>
            <tr>
              <td align="center" style={{ padding: "40px 0" }}>
                {/* CARD */}
                <table
                  width="600"
                  cellPadding={0}
                  cellSpacing={0}
                  style={{
                    width: "100%",
                    maxWidth: 600,
                    border: "1px solid #EBEBEB",
                    borderRadius: 30,
                    overflow: "hidden",
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  <tbody>
                    {/* LOGO */}
                    <tr>
                      <td align="center" style={{ padding: "44px 0" }}>
                        <img
                          src="https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/8bf0def7-1ff5-45f9-821b-69bd2ef178e3.png"
                          width="210"
                          alt="Persada"
                        />
                      </td>
                    </tr>

                    {/* TITLE */}
                    <tr>
                      <td
                        align="center"
                        style={{
                          padding: "0 40px 18px",
                          borderBottom: "1px solid #EFF1F4",
                        }}
                      >
                        <h1
                          style={{
                            margin: 0,
                            fontSize: 24,
                            fontWeight: 700,
                            color: "#141414",
                            letterSpacing: "-1px",
                          }}
                        >
                          Reset Password Code
                        </h1>
                      </td>
                    </tr>

                    {/* OTP */}
                    <tr>
                      <td style={{ padding: 40 }}>
                        <table width="100%" cellPadding={0} cellSpacing={0}>
                          <tbody>
                            <tr>
                              <td
                                align="center"
                                style={{
                                  backgroundColor: "#F0F0F0",
                                  padding: 20,
                                }}
                              >
                                <p style={{ margin: 0, fontSize: 16 }}>
                                  Your OTP Code:
                                </p>

                                <p
                                  style={{
                                    margin: "42px 0 30px",
                                    fontSize: 45,
                                    letterSpacing: 2,
                                  }}
                                >
                                  {otp}
                                </p>

                                <p style={{ margin: 0, fontSize: 16 }}>
                                  This Code will expire soon.
                                </p>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>

                    {/* COPY */}
                    {/* <tr>
                    <td align="center" style={{ paddingBottom: 30 }}>
                      <table cellPadding={0} cellSpacing={0}>
                        <tbody>
                          <tr>
                            <td
                              style={{
                                backgroundColor: "#0666EB",
                                borderRadius: 15,
                                padding: 10,
                              }}
                            >
                              <img
                                src="https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/496896d8-7f86-434b-ada8-48df7885fd1d.png"
                                width="29"
                                height="29"
                                alt="Copy OTP"
                              />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr> */}

                    {/* FOOTER — MENYATU */}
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
                              <td align="left">
                                <img
                                  src="https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/dbca7018-df39-4aa3-8972-f53ffc879e5a.png"
                                  width="88"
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
                                    style={{ marginLeft: 6 }}
                                  />
                                ))}
                              </td>
                            </tr>

                            <tr>
                              <td
                                colSpan={2}
                                style={{
                                  paddingTop: 15,
                                  fontSize: 14,
                                  color: "#777777",
                                }}
                              >
                                Jl. Poltangan Raya No. 35 Jakarta Selatan 12530
                              </td>
                            </tr>

                            <tr>
                              <td
                                colSpan={2}
                                style={{
                                  fontSize: 12,
                                  color: "#777777",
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
                {/* END CARD */}
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </Html>
  );
}

export default OtpMail;
