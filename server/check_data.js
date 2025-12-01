
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT) || 5432,
});

async function checkData() {
  try {
    await db.connect();
    console.log("Connected to DB");
    const res = await db.query("SELECT * FROM movies");
    console.log("Movies count:", res.rows.length);
    console.log("Movies:", res.rows);
    await db.end();
  } catch (err) {
    console.error(err);
  }
}

checkData();
