import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "dotenv/config";
import { Html } from "@react-email/components";
import React from "react";
const PORT = process.env.PORT;
const URL = process.env.URL;
export function VerifyEmail({ verifyUrl, name, email, role, position, }) {
    const verifyLink = `${URL}/user/register/${verifyUrl}/${email}/${role}`;
    const spacer = (h) => (_jsx("tr", { children: _jsx("td", { children: _jsx("div", { style: { lineHeight: `${h}px`, fontSize: "1px" }, children: "\u00A0" }) }) }));
    return (_jsx(Html, { children: _jsx("body", { style: {
                margin: 0,
                padding: 0,
                background: "#ffffff",
                fontFamily: "Inter, BlinkMacSystemFont, Segoe UI, Arial, Helvetica Neue, sans-serif",
            }, children: _jsx("table", { width: "100%", cellPadding: "0", cellSpacing: "0", children: _jsxs("tbody", { children: [spacer(70), _jsx("tr", { children: _jsx("td", { align: "center", children: _jsx("table", { width: "600", cellPadding: "0", cellSpacing: "0", style: {
                                        background: "#ffffff",
                                        border: "1px solid #CECECE",
                                        borderRadius: "20px",
                                        overflow: "hidden",
                                    }, children: _jsxs("tbody", { children: [spacer(50), _jsx("tr", { children: _jsx("td", { align: "center", children: _jsx("table", { width: "200", children: _jsx("tbody", { children: _jsx("tr", { children: _jsx("td", { children: _jsx("img", { src: "https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/dbca7018-df39-4aa3-8972-f53ffc879e5a.png", width: "200", alt: "Company Logo", style: {
                                                                            display: "block",
                                                                        } }) }) }) }) }) }) }), spacer(40), _jsx("tr", { children: _jsx("td", { align: "center", children: _jsx("table", { width: "339", children: _jsx("tbody", { children: _jsx("tr", { children: _jsx("td", { children: _jsxs("h1", { style: {
                                                                            margin: "0",
                                                                            fontSize: "24px",
                                                                            fontWeight: 600,
                                                                            color: "#111111",
                                                                            letterSpacing: "-1px",
                                                                            textAlign: "center",
                                                                        }, children: ["Invitation to Psychological Assessment for", " ", position] }) }) }) }) }) }) }), spacer(40), [
                                                `Yth. Bapak/Ibu ${name},`,
                                                `Dalam rangka proses seleksi karyawan di PT Personel Alih Daya Tbk (PERSADA), kami mengundang Saudara/i untuk mengikuti psychological assessment (psikotes) untuk posisi ${position}.`,
                                                "Hormat kami,",
                                                "Human Resources",
                                            ].map((text, i) => (_jsxs(React.Fragment, { children: [_jsx("tr", { children: _jsx("td", { align: "center", children: _jsx("table", { width: "491", children: _jsx("tbody", { children: _jsx("tr", { children: _jsx("td", { children: _jsx("p", { style: {
                                                                                    margin: 0,
                                                                                    fontSize: "15px",
                                                                                    lineHeight: "22px",
                                                                                    fontWeight: 500,
                                                                                    letterSpacing: "-0.6px",
                                                                                    color: "#424040",
                                                                                    textAlign: "justify",
                                                                                }, children: text }) }) }) }) }) }) }, i), spacer(17)] }, i))), spacer(23), _jsx("tr", { children: _jsx("td", { align: "center", children: _jsx("table", { width: "154", children: _jsx("tbody", { children: _jsx("tr", { children: _jsx("td", { style: {
                                                                        backgroundColor: "#0057FF",
                                                                        borderRadius: "8px",
                                                                        textAlign: "center",
                                                                    }, children: _jsx("a", { href: verifyLink, style: {
                                                                            display: "inline-block",
                                                                            lineHeight: "40px",
                                                                            backgroundColor: "#0057FF",
                                                                            color: "#FFFFFF",
                                                                            fontFamily: "Inter, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
                                                                            fontSize: "15px",
                                                                            fontWeight: 700,
                                                                            letterSpacing: "-0.5px",
                                                                            textDecoration: "none",
                                                                            borderRadius: "8px",
                                                                        }, children: "Verify my account" }) }) }) }) }) }) }), spacer(30), _jsx("tr", { children: _jsx("td", { align: "center", children: _jsx("table", { width: "420", children: _jsx("tbody", { children: _jsx("tr", { children: _jsx("td", { style: {
                                                                        backgroundColor: "#F7F5F7",
                                                                        padding: "20px 30px",
                                                                        borderRadius: "8px",
                                                                        fontSize: "12px",
                                                                        lineHeight: "18px",
                                                                        color: "#767578",
                                                                        textAlign: "center",
                                                                        fontFamily: "Albert Sans, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
                                                                    }, children: "This email message was auto-generated. Please do not respond. If you need additional help, please contact us below!" }) }) }) }) }) }), spacer(40), _jsx("tr", { children: _jsx("td", { style: {
                                                        backgroundColor: "#F2F0FA",
                                                        padding: "20px 40px",
                                                    }, children: _jsx("table", { width: "100%", children: _jsxs("tbody", { children: [_jsx("tr", { children: _jsx("td", { children: _jsx("table", { width: "100%", children: _jsx("tbody", { children: _jsxs("tr", { children: [_jsx("td", { align: "left", children: _jsx("img", { src: "https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/dbca7018-df39-4aa3-8972-f53ffc879e5a.png", width: "88", style: { display: "block" } }) }), _jsx("td", { align: "right", children: [
                                                                                                "9376a474-5314-421b-ab97-a84be267e0a5",
                                                                                                "809c0ef8-2199-46ff-a696-da68be63f3fb",
                                                                                                "7be4b2a7-8c13-4024-999c-9300edc59718",
                                                                                                "d59852ff-a8b3-4df7-ae5a-f1e4d89a630f",
                                                                                                "6fc7d420-7048-48d0-b754-2bdfc343ecb3",
                                                                                            ].map((id, i) => (_jsx("img", { src: `https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/${id}.png`, width: "29", style: {
                                                                                                    marginLeft: "6px",
                                                                                                    verticalAlign: "middle",
                                                                                                } }, i))) })] }) }) }) }) }), spacer(15), _jsx("tr", { children: _jsx("td", { style: {
                                                                            fontSize: "14px",
                                                                            lineHeight: "21px",
                                                                            color: "#777777",
                                                                            fontFamily: "Inter Tight, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
                                                                        }, children: "Jl. Poltangan Raya No. 35 Jakarta Selatan 12530" }) }), spacer(4), _jsx("tr", { children: _jsx("td", { style: {
                                                                            fontSize: "12px",
                                                                            lineHeight: "21px",
                                                                            color: "#777777",
                                                                            fontFamily: "Inter Tight, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
                                                                        }, children: "Copyright \u00A9 2025 All rights reserved." }) })] }) }) }) })] }) }) }) }), spacer(50)] }) }) }) }));
}
export default VerifyEmail;
