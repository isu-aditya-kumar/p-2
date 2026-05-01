import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const emailConfig = {
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: process.env.EMAIL_SECURE === "true",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
};

//transporter
const transporter = nodemailer.createTransport(emailConfig);

// Verify connection configuration
const verifyConnection = async () => {
  try {
    await transporter.verify();
    console.log("Email service is ready to send emails");
    return true;
  } catch (error) {
    console.error("Error connecting to email service:", error);
    return false;
  }
};

export { transporter, verifyConnection };
