// scripts/cron.ts
import dotenv from "dotenv";
import cron from "node-cron";
import mysql from "mysql2/promise";
import nodemailer from "nodemailer";

dotenv.config({ path: ".env.local" });

interface MailOptions {
  to: string;
  subject: string;
  text: string;
}

async function getPool() {
  return mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "helpdeskpro",
    connectionLimit: 5,
  });
}

async function sendMail({ to, subject, text }: MailOptions) {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT || 587),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.FROM_EMAIL,
    to,
    subject,
    text,
  });
}

async function checkPending() {
  const pool = await getPool();

  const [rows] = await pool.query<any[]>(`
    SELECT t.id, t.title, t.assignedTo, u.email as agentEmail
    FROM tickets t
    JOIN users u ON u.id = t.assignedTo
    WHERE t.status = 'open' AND TIMESTAMPDIFF(HOUR, t.updatedAt, NOW()) >= 48
  `);

  for (const t of rows) {
    if (!t.agentEmail) continue;

    try {
      await sendMail({
        to: t.agentEmail,
        subject: `Recordatorio: ticket sin respuesta (#${t.id})`,
        text: `El ticket "${t.title}" no ha tenido una respuesta en 48 horas. Por favor revisa.`,
      });
      console.log("Recordatorio enviado para ticket", t.id);
    } catch (err) {
      console.error("Error enviando recordatorio", err);
    }
  }

  await pool.end();
}

cron.schedule("0 * * * *", () => {
  console.log("Cron running checkPending", new Date().toISOString());
  checkPending().catch(console.error);
});

// Permitir ejecución manual
if (require.main === module) {
  checkPending()
    .then(() => console.log("Cron one-shot complete"))
    .catch(console.error);
}
