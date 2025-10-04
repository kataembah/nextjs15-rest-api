import db from "../../../../../lib/db";
import bcrypt from "bcryptjs";
import { signToken } from "../../../../../lib/jwt";
import { NextRequest } from "next/server";

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login user dan dapatkan JWT token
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
 *         description: JWT token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Username and password are required
 *       401:
 *         description: Unauthorized (wrong password)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Wrong password
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: User not found
 */

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    // Validasi input
    if (!username || !password) {
      return Response.json(
        { error: "Username and password are required" },
        { status: 400 }
      );
    }

    // Cari user di database
    const [rows] = await db.query("SELECT * FROM users WHERE username=?", [
      username,
    ]);
    if ((rows as any[]).length === 0) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const user = (rows as any[])[0];

    // Bandingkan password
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return Response.json({ error: "Wrong password" }, { status: 401 });
    }

    // Generate JWT
    const token = signToken({ id: user.id, username: user.username });

    return Response.json({ token });
  } catch (err: any) {
    return Response.json(
      { error: err.message || "Internal server error" },
      { status: 500 }
    );
  }
}
