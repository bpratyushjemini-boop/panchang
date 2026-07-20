import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { buildSystemPrompt } from "@/lib/ai/system-prompt";
import { ChatAPIRequest } from "@/types/chat";

export async function POST(request: NextRequest) {
  try {
    const body: ChatAPIRequest = await request.json();
    const { messages, context } = body;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey || apiKey === "sk-your-key-here" || apiKey.trim() === "") {
      return NextResponse.json(
        { 
          content: "Please configure a valid `OPENAI_API_KEY` in `.env.local` to enable the Panchang AI Assistant. If you are using a swappable provider, verify your server configuration." 
        },
        { status: 200 }
      );
    }

    const modelName = process.env.OPENAI_MODEL || "gpt-4o-mini";
    const baseURL = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";

    const openai = new OpenAI({
      apiKey,
      baseURL,
    });

    // Build the system prompt injecting local database knowledge and active user settings
    const systemPrompt = buildSystemPrompt(context);

    const response = await openai.chat.completions.create({
      model: modelName,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((m) => ({
          role: m.role as "user" | "assistant" | "system",
          content: m.content,
        })),
      ],
      temperature: 0.6,
      max_tokens: 1000,
    });

    const reply = response.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ content: reply });
  } catch (error: any) {
    console.error("Panchang AI API Error:", error);
    return NextResponse.json(
      { 
        content: "Error communicating with the AI service. Please verify your internet connection or try again later." 
      },
      { status: 500 }
    );
  }
}
