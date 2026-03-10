import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// Mail route
app.post("/send/mail", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please provide all details",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "kulbirk.2005@gmail.com", // your real email
        pass: "hifg kjee zgpc xiwo",     // your app password
      },
    });

    await transporter.sendMail({
      from: "kulbirk.2005@gmail.com",  // must match the user above
      to: "kulbirk.2005@gmail.com",    // where you want to receive emails
      subject: `Message from ${name}`,
      text: `Email: ${email}\nMessage: ${message}`,
    });

    res.status(200).json({
      success: true,
      message: "Mail sent successfully!",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Mail failed to send",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});