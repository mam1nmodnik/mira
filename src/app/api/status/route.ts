export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ mode: process.env.GIGACHAT_CREDENTIALS ? "gigachat" : "local" });
}
