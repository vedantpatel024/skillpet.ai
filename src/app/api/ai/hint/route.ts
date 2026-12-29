import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient, getGeminiModel } from "@/lib/gemini/client";

export async function POST(req: NextRequest) {
  try {
    const { question, petName, fallbackHint } = (await req.json()) as {
      question: string;
      petName?: string;
      fallbackHint?: string;
    };

    const ai = getGeminiClient();
    if (!ai) {
      return NextResponse.json({
        hint:
          fallbackHint ||
          "Break the question down into task, context, and expected output!",
        source: "demo",
      });
    }

    const response = await ai.models.generateContent({
      model: getGeminiModel(),
      contents: `You are ${petName || "Rexi"}, a friendly AI study pet on SkillPet. Give a short, encouraging 1-2 sentence hint (without giving away the exact answer) for this lesson question:\n\n"${question}"`,
    });

    return NextResponse.json({
      hint: response.text?.trim() || fallbackHint || "Think about clarity and specificity!",
      source: "gemini",
    });
  } catch (error) {
    console.error("Gemini hint error:", error);
    return NextResponse.json(
      {
        hint: "Focus on which option gives clear, specific instructions.",
        source: "fallback",
      },
      { status: 200 }
    );
  }
}
