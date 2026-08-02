import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";

const app = express();
const PORT = 3000;

app.use(express.json());

// Enable CORS for API routes so any client or deployed preview can access data
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Storage path for persistent disk file
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "responses.json");

interface ResponseData {
  id: string;
  name: string;
  date: string;
  time: string;
  browser?: string;
  device?: string;
  location?: string;
  q1?: string;
  q2?: string;
  q3?: string;
  q4?: string;
  q5?: string;
  q6?: string;
  promiseAccepted?: boolean;
  signature?: string;
  timestamp: number;
}

let savedResponses: ResponseData[] = [];

// Initialize & load existing responses from disk
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (fs.existsSync(DATA_FILE)) {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    savedResponses = JSON.parse(raw);
  }
} catch (e) {
  console.warn("Could not load responses from file:", e);
}

function persistResponsesToDisk() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(savedResponses, null, 2), "utf-8");
  } catch (e) {
    console.error("Error writing responses to disk:", e);
  }
}

// API route for recording questionnaire response
app.post(["/api/send-email", "/api/friendship/submit"], async (req, res) => {
  try {
    const data = req.body as ResponseData;
    if (!data.id) {
      data.id = `resp_${Date.now()}`;
    }
    if (!data.timestamp) {
      data.timestamp = Date.now();
    }

    // Deduplicate & save in memory and disk
    savedResponses = [data, ...savedResponses.filter((r) => r.id !== data.id)];
    persistResponsesToDisk();

    console.log(`[Response Service] Recorded response from ${data.name || 'Dhanushka'}:`, data.id);

    // Gmail SMTP credentials
    const smtpUser = process.env.SMTP_USER || "pardhupavan457@gmail.com";
    const smtpPass = process.env.SMTP_PASS || "tahgxlkqlrkhktrs";
    const toEmail = process.env.NOTIFICATION_EMAIL || "pardhupavan457@gmail.com";

    let emailSent = false;
    let messageInfo = "Saved permanently in backend database";

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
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
              <p><strong>Device Info:</strong> ${data.device || 'Unknown'} (${data.browser || 'Unknown'})</p>
              <p><strong>Location/Timezone:</strong> ${data.location || 'Unknown'}</p>
              <hr style="border-color: #334155;" />
              <h3>Answers from the Heart:</h3>
              <p><strong>Q1 (Relationship):</strong> ${data.q1 || 'N/A'}</p>
              <p><strong>Q2 (Movie):</strong> ${data.q2 || 'N/A'}</p>
              <p><strong>Q3 (Funniest Moment):</strong> ${data.q3 || 'N/A'}</p>
              <p><strong>Q4 (Special Song):</strong> ${data.q4 || 'N/A'}</p>
              <p><strong>Q5 (Unsaid Feeling):</strong> ${data.q5 || 'N/A'}</p>
              <p><strong>Q6 (What kind of person am I):</strong> ${data.q6 || 'N/A'}</p>
              <hr style="border-color: #334155;" />
              <p><strong>Promise Accepted:</strong> ${data.promiseAccepted ? 'YES ❤️' : 'NO'}</p>
              <p><strong>Digital Signature:</strong> ${data.signature || 'Dhanushka'}</p>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
        messageInfo = "Email successfully sent via SMTP to " + toEmail;
      } catch (emailErr) {
        console.error("[Email Service Error]", emailErr);
        messageInfo = "Stored safely on server disk (SMTP fallback mode)";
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

// GET all recorded responses
app.get("/api/responses", (_req, res) => {
  res.json({
    total: savedResponses.length,
    responses: savedResponses,
  });
});

// POST to clear recorded responses
app.post("/api/responses/clear", (_req, res) => {
  savedResponses = [];
  persistResponsesToDisk();
  res.json({ success: true, message: "All recorded responses have been cleared from server disk." });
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
