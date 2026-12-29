import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient, getGeminiModel } from "@/lib/gemini/client";

export async function POST(req: NextRequest) {
  try {
    const { message, petName, courseTitle } = (await req.json()) as {
      message: string;
      petName?: string;
      courseTitle?: string;
    };

    const ai = getGeminiClient();
    if (!ai) {
      return NextResponse.json({
        reply: `${petName || "Rexi"} says: Great question! When you add your GEMINI_API_KEY in .env.local, I'll answer "${message}" with live Gemini AI! For now, remember that clear context and examples are the secret to mastering ${courseTitle || "AI"}.`,
        source: "demo",
      });
    }

    const response = await ai.models.generateContent({
      model: getGeminiModel(),
      contents: `You are ${petName || "Rexi"}, a cheerful AI learning companion on SkillPet helping a student study "${courseTitle || "AI & Tech"}". Answer concisely in 2-4 sentences:\n\nStudent: ${message}`,
    });

    return NextResponse.json({
      reply: response.text?.trim() || "Keep going! You're doing great!",
      source: "gemini",
    });
  } catch (error) {
    console.error("Gemini tutor error:", error);
    return NextResponse.json(
      {
        reply: "Oops, I had a quick hiccup connecting to Gemini. Try again in a moment!",
        source: "fallback",
      },
      { status: 200 }
    );
  }
}
