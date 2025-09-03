import cron from "node-cron";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import process from "process";

dotenv.config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GOOGLE_APP_EMAIL,
      pass: process.env.GOOGLE_APP_PASSWORD,
    },
});

cron.schedule('51-53 * * * *', () => {
    (async () => {
        const info = await transporter.sendMail({
            from: process.env.GOOGLE_APP_EMAIL,
            to: process.env.GOOGLE_APP_EMAIL,
            subject: "Enter the subject of your mail here.",
            text: "Enter your message here.", // plain‑text body
            html: "<b>Enter your html message here.</b>", // HTML body
        });
    
        console.log("Mail sent :", info.messageId);
    })();
});