import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory store for memory persistence
interface ResponseData {
  id: string;
  name: string;
  date: string;
  time: string;
  browser: string;
  device: string;
  location: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  q6: string;
  promiseAccepted: boolean;
  signature: string;
  timestamp: number;
}

const savedResponses: ResponseData[] = [];

// API route for sending email response
app.post(["/api/send-email", "/api/friendship/submit"], async (req, res) => {
  try {
    const data = req.body as ResponseData;
    if (!data.id) {
      data.id = `resp_${Date.now()}`;
    }
    data.timestamp = Date.now();

    // Store in memory so it's never lost
    savedResponses.push(data);

    console.log(`[Email Service] New response recorded from ${data.name || 'Dhanushka'}:`, data);

    // If SMTP credentials exist in process.env, send email
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.NOTIFICATION_EMAIL || "pardhupavan457@gmail.com";

    let emailSent = false;
    let messageInfo = "Saved locally in backend server";

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const mailOptions = {
          from: `"Our Forever Story" <${smtpUser}>`,
          to: toEmail,
          subject: `💙 Friendship Day Response From ${data.name || 'Dhanushka'}`,
          html: `
            <div style="font-family: Arial, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; border-radius: 12px;">
              <h2 style="color: #60a5fa; border-bottom: 2px solid #3b82f6; padding-bottom: 8px;">
                💙 Friendship Day Response From ${data.name || 'Dhanushka'}
              </h2>
              <p><strong>Date & Time:</strong> ${data.date} at ${data.time}</p>
              <p><strong>Device Info:</strong> ${data.device} (${data.browser})</p>
              <p><strong>Location/Timezone:</strong> ${data.location}</p>
              <hr style="border-color: #334155;" />
              <h3>Answers from the Heart:</h3>
              <p><strong>Q1 (Relationship):</strong> ${data.q1}</p>
              <p><strong>Q2 (Movie):</strong> ${data.q2}</p>
              <p><strong>Q3 (Funniest Moment):</strong> ${data.q3}</p>
              <p><strong>Q4 (Special Song):</strong> ${data.q4}</p>
              <p><strong>Q5 (Unsaid Feeling):</strong> ${data.q5}</p>
              <p><strong>Q6 (What kind of person am I):</strong> ${data.q6}</p>
              <hr style="border-color: #334155;" />
              <p><strong>Promise Accepted:</strong> ${data.promiseAccepted ? 'YES ❤️' : 'NO'}</p>
              <p><strong>Digital Signature:</strong> ${data.signature}</p>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
        messageInfo = "Email successfully sent via SMTP to " + toEmail;
      } catch (emailErr) {
        console.error("[Email Service Error]", emailErr);
        messageInfo = "Stored safely in memory (SMTP fallback mode)";
      }
    }

    res.status(200).json({
      success: true,
      message: "💚 Your memories have safely reached my heart. Thank you... ❤️",
      emailSent,
      details: messageInfo,
      responseId: data.id,
    });
  } catch (err: any) {
    console.error("Error in /api/send-email:", err);
    res.status(500).json({
      success: false,
      message: "Failed to process response",
      error: err.message,
    });
  }
});

app.get("/api/responses", (_req, res) => {
  res.json({
    total: savedResponses.length,
    responses: savedResponses,
  });
});

app.post("/api/responses/clear", (_req, res) => {
  savedResponses.length = 0;
  res.json({ success: true, message: "All recorded responses have been cleared from server memory." });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
