import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

async function test() {
  try {
    const pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    const [rows] = await pool.query("SELECT DATABASE() AS dbName");
    console.log("Connected to database:", rows[0].dbName);
    process.exit();
  } catch (err) {
    console.error("DB connection failed:", err);  // log full error
    process.exit(1);
  }
}

test();
