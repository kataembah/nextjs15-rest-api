// Import fungsi verifyToken dari file jwt untuk memverifikasi token JWT
import { verifyToken } from "../../../../lib/jwt";

// Fungsi middleware autentikasi untuk memeriksa apakah request memiliki token yang valid
export default function authMiddleware(req: Request) {
  // Ambil header 'authorization' dari request
  const authHeader = req.headers.get("authorization");
  // Jika tidak ada header authorization, kembalikan null (tidak diizinkan)
  if (!authHeader) return null;
  // Ambil token dari header, formatnya biasanya: "Bearer <token>"
  const token = authHeader.split(" ")[1];
  // Verifikasi token menggunakan fungsi verifyToken
  return verifyToken(token);
}
