import "dotenv/config";
import db from "./db"; // Pastikan db sudah dikonfigurasi untuk koneksi MySQL

export async function migrate(): Promise<void> {
  // Membuat tabel users jika belum ada
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}
