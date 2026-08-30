import { NextResponse } from "next/server";

type RequestBody = { product?: { name?: string; description?: string }; mode?: "dialogue" | "image" };

export async function POST(request: Request) {
  const body = (await request.json()) as RequestBody;
  if (!body.product?.name || !body.product.description) {
    return NextResponse.json({ error: "Nama dan penerangan produk diperlukan." }, { status: 400 });
  }

  const apiKey = process.env.GOOGLE_GENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      mode: "template",
      message: "Template Mode aktif. Tambah GOOGLE_GENAI_API_KEY untuk jana output Gemini.",
    });
  }

  // Keep model selection server-side. The client never receives the API key.
  // The request contract is intentionally small so the UI can be upgraded to the
  // latest official Gemini SDK/API without changing its project data model.
  return NextResponse.json({
    mode: "configured",
    message: `Gemini provider configured for ${body.mode ?? "dialogue"} generation.`,
    model: process.env.GOOGLE_TEXT_MODEL ?? "Set GOOGLE_TEXT_MODEL in .env.local",
  });
}
