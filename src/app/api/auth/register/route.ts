import db from "../../../../../lib/db";
import bcrypt from "bcryptjs";
import { NextRequest } from "next/server";

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register user baru
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: johndoe
 *               password:
 *                 type: string
 *                 example: secret123
 *     responses:
 *       200:
 *         description: Register success
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Register success
 *       400:
 *         description: User already exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: User already exists
 */

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();
  const hashed = await bcrypt.hash(password, 10);

  // Cek user sudah ada
  const [rows] = await db.query("SELECT * FROM users WHERE username=?", [
    username,
  ]);
  if ((rows as any[]).length) {
    return Response.json({ error: "User already exists" }, { status: 400 });
  }

  await db.query("INSERT INTO users (username, password) VALUES (?, ?)", [
    username,
    hashed,
  ]);
  return Response.json({ message: "Register success" });
}
