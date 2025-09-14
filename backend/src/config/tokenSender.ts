import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    connectionTimeout: 600000,
    socketTimeout: 6000000,
    auth: {
        type: "login",
        user: "m.affanfahrozi@gmail.com",
        pass: "lquf hequ itai rniy",
        //user: process.env.SMTP_USERR,
        //pass: process.env.SMTP_PASS
    },
    tls: {
        ciphers: 'SSLv3'
    }
});

const token = jwt.sign({
    data: 'Token data'
}, 'ourScretKey', {expiresIn: '10m'});

const mailConfiguration = {
    from: "m.affanfahrozi@gmail.com",
    to: "m.affanfahrozi@gmail.com",

    subject: 'Email verification',

    text: `Hello! Please click the link below to verify your email address
            http://localhost:3005/verify/${token}`
};

transporter.sendMail(mailConfiguration, function(error, info){
    if (error) {
        throw error;
    };
    console.info('Email sent succesfully');
    console.info(info);
});

export default transporter;