import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 500 });
  }

  const body = (await request.json()) as { imageUrl?: string; target?: string };
  if (!body.imageUrl || !["roof", "yard"].includes(body.target ?? "")) {
    return NextResponse.json({ error: "An image URL and analysis target are required." }, { status: 400 });
  }

  const target = body.target === "yard" ? "yard" : "roof";
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      input: [{ role: "user", content: [
        { type: "input_text", text: `Analyze this residential satellite image for ${target} condition. Return a concise, practical report with: condition, notable observations, confidence, and recommended next steps. Do not claim certainty from satellite imagery; clearly label estimates.` },
        { type: "input_image", image_url: body.imageUrl },
      ] }],
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    return NextResponse.json({ error: `OpenAI analysis failed: ${detail}` }, { status: response.status });
  }

  const result = (await response.json()) as { output_text?: string };
  return NextResponse.json({ analysis: result.output_text ?? "No analysis was returned." });
}
