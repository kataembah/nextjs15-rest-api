import { swaggerSpec } from "../../../../lib/swagger";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  return Response.json(swaggerSpec);
}
