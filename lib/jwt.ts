import jwt from "jsonwebtoken";

// Interface ini mendefinisikan struktur data payload yang akan disimpan di dalam token JWT
interface JwtPayload {
  id: number;
  username: string;
}

// Fungsi ini digunakan untuk membuat (menandatangani) token JWT baru
// Parameter: payload (data user yang ingin dimasukkan ke token)
// Return: string token JWT yang sudah terenkripsi
export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: "15m", // Token akan expired dalam 15 menit
  });
}

// Fungsi ini digunakan untuk memverifikasi token JWT yang dikirim oleh client
// Parameter: token (string token JWT yang ingin diverifikasi)
// Return: data payload jika token valid, atau null jika token tidak valid/expired
export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
  } catch {
    return null; // Jika verifikasi gagal (token salah/expired), kembalikan null
  }
}
