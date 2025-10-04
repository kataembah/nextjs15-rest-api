import db from "../../../../../lib/db";
import authMiddleware from "../../middleware/auth";
import bcrypt from "bcryptjs";
import { NextRequest } from "next/server";

/**
 * @swagger
 * /api/auth/user:
 *   get:
 *     summary: Mendapatkan daftar user (harus login)
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List user
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   username:
 *                     type: string
 *                     example: johndoe
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Unauthorized
 *   post:
 *     summary: Membuat user baru (harus login)
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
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
 *         description: User created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User created
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Unauthorized
 *   put:
 *     summary: Update user (harus login)
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *               - username
 *             properties:
 *               id:
 *                 type: integer
 *                 example: 1
 *               username:
 *                 type: string
 *                 example: johndoe
 *     responses:
 *       200:
 *         description: User updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User updated
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Unauthorized
 *   delete:
 *     summary: Hapus user (harus login)
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *             properties:
 *               id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: User deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User deleted
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Unauthorized
 */

// GET: List users
export async function GET(req: NextRequest) {
  const user = authMiddleware(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const [rows] = await db.query("SELECT id, username FROM users");
  return Response.json(rows);
}

// POST: Create user
export async function POST(req: NextRequest) {
  const user = authMiddleware(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { username, password } = await req.json();
  const hashed = await bcrypt.hash(password, 10);
  await db.query("INSERT INTO users (username, password) VALUES (?, ?)", [
    username,
    hashed,
  ]);
  return Response.json({ message: "User created" });
}

// PUT: Update user
export async function PUT(req: NextRequest) {
  const user = authMiddleware(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { id, username } = await req.json();
  await db.query("UPDATE users SET username=? WHERE id=?", [username, id]);
  return Response.json({ message: "User updated" });
}

// DELETE: Delete user
export async function DELETE(req: NextRequest) {
  const user = authMiddleware(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  await db.query("DELETE FROM users WHERE id=?", [id]);
  return Response.json({ message: "User deleted" });
}
