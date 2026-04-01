"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a sports betting analyst and data scientist. Generate comprehensive betting analysis including: Market Movement Analysis, Value Bet Identification, Statistical Model Inputs, Risk Assessment, Bankroll Management Strategy, Line Shopping Recommendations, and Historical Performance Context." },
        { role: "user", content: JSON.stringify(body) },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
