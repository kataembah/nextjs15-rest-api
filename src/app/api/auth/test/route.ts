/**
 * @swagger
 * /api/auth/test:
 *   get:
 *     summary: Test endpoint
 *     responses:
 *       200:
 *         description: OK
 */
export async function GET() {
  return Response.json({ message: "ok" });
}
