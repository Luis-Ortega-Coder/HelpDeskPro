// scripts/seed.js
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
  });

  console.log("Conectado a MySQL.");

  const passClient = await bcrypt.hash("client123", 10);
  const passAgent = await bcrypt.hash("agent123", 10);

  await db.execute(
    `INSERT INTO users (name, email, password, role)
     VALUES 
      ('Cliente Test', 'client@example.com', ?, 'client'),
      ('Agente Test', 'agent@example.com', ?, 'agent')`,
    [passClient, passAgent]
  );

  console.log("Usuarios creados correctamente.");
  process.exit(0);
}

main().catch(err => {
  console.error("Error ejecutando seed:", err);
  process.exit(1);
});
