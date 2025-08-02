const nodemailer = require("nodemailer");

const sendOTPEmail = async (toEmail, otp) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"PayGuard OTP" <${process.env.GMAIL_USER}>`,
      to: toEmail,
      subject: "Your OTP for Verification",
      html: `<h2>Your OTP is: <span style="color:#0d6efd">${otp}</span></h2><p>Use this to verify your action. Do not share it with anyone.</p>`,
    };

    await transporter.sendMail(mailOptions);
    console.log("OTP sent to:", toEmail);
  } catch (error) {
    console.error("Error sending OTP:", error);
    throw new Error("Failed to send OTP");
  }
};

module.exports = sendOTPEmail;
