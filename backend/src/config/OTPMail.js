import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Html } from "@react-email/components";
export function OtpMail({ otp }) {
    return (_jsx(Html, { children: _jsx("body", { style: {
                margin: 0,
                padding: 0,
                backgroundColor: "#FFFFFF",
                fontFamily: "Roboto, BlinkMacSystemFont, Segoe UI, Helvetica Neue, Arial, sans-serif",
            }, children: _jsx("table", { width: "100%", cellPadding: 0, cellSpacing: 0, children: _jsx("tbody", { children: _jsx("tr", { children: _jsx("td", { align: "center", style: { padding: "40px 0" }, children: _jsx("table", { width: "600", cellPadding: 0, cellSpacing: 0, style: {
                                    width: "100%",
                                    maxWidth: 600,
                                    border: "1px solid #EBEBEB",
                                    borderRadius: 30,
                                    overflow: "hidden",
                                    backgroundColor: "#FFFFFF",
                                }, children: _jsxs("tbody", { children: [_jsx("tr", { children: _jsx("td", { align: "center", style: { padding: "44px 0" }, children: _jsx("img", { src: "https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/8bf0def7-1ff5-45f9-821b-69bd2ef178e3.png", width: "210", alt: "Persada" }) }) }), _jsx("tr", { children: _jsx("td", { align: "center", style: {
                                                    padding: "0 40px 18px",
                                                    borderBottom: "1px solid #EFF1F4",
                                                }, children: _jsx("h1", { style: {
                                                        margin: 0,
                                                        fontSize: 24,
                                                        fontWeight: 700,
                                                        color: "#141414",
                                                        letterSpacing: "-1px",
                                                    }, children: "Reset Password Code" }) }) }), _jsx("tr", { children: _jsx("td", { style: { padding: 40 }, children: _jsx("table", { width: "100%", cellPadding: 0, cellSpacing: 0, children: _jsx("tbody", { children: _jsx("tr", { children: _jsxs("td", { align: "center", style: {
                                                                    backgroundColor: "#F0F0F0",
                                                                    padding: 20,
                                                                }, children: [_jsx("p", { style: { margin: 0, fontSize: 16 }, children: "Your OTP Code:" }), _jsx("p", { style: {
                                                                            margin: "42px 0 30px",
                                                                            fontSize: 45,
                                                                            letterSpacing: 2,
                                                                        }, children: otp }), _jsx("p", { style: { margin: 0, fontSize: 16 }, children: "This Code will expire soon." })] }) }) }) }) }) }), _jsx("tr", { children: _jsx("td", { style: {
                                                    backgroundColor: "#F2F0FA",
                                                    padding: "20px 40px",
                                                }, children: _jsx("table", { width: "100%", children: _jsxs("tbody", { children: [_jsxs("tr", { children: [_jsx("td", { align: "left", children: _jsx("img", { src: "https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/dbca7018-df39-4aa3-8972-f53ffc879e5a.png", width: "88" }) }), _jsx("td", { align: "right", children: [
                                                                            "9376a474-5314-421b-ab97-a84be267e0a5",
                                                                            "809c0ef8-2199-46ff-a696-da68be63f3fb",
                                                                            "7be4b2a7-8c13-4024-999c-9300edc59718",
                                                                            "d59852ff-a8b3-4df7-ae5a-f1e4d89a630f",
                                                                            "6fc7d420-7048-48d0-b754-2bdfc343ecb3",
                                                                        ].map((id, i) => (_jsx("img", { src: `https://00118f3c-09d6-4f2a-9739-31d8f66b4edc.b-cdn.net/e/b0d9a95a-38f0-4d96-a0e6-4a0ad2ac7b36/${id}.png`, width: "29", style: { marginLeft: 6 } }, i))) })] }), _jsx("tr", { children: _jsx("td", { colSpan: 2, style: {
                                                                        paddingTop: 15,
                                                                        fontSize: 14,
                                                                        color: "#777777",
                                                                    }, children: "Jl. Poltangan Raya No. 35 Jakarta Selatan 12530" }) }), _jsx("tr", { children: _jsx("td", { colSpan: 2, style: {
                                                                        fontSize: 12,
                                                                        color: "#777777",
                                                                    }, children: "Copyright \u00A9 2025 All rights reserved." }) })] }) }) }) })] }) }) }) }) }) }) }) }));
}
export default OtpMail;
