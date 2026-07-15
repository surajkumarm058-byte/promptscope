import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is empty" },
        { status: 400 }
      );
    }

    let score = 0;
    const feedback: string[] = [];

    // Length check
    if (prompt.length > 50) {
      score += 20;
    } else {
      feedback.push("Add more details to your prompt");
    }

    // Clear goal
    const goalWords = [
      "create",
      "build",
      "generate",
      "explain",
      "analyze",
      "design",
      "write",
    ];

    if (goalWords.some(word => prompt.toLowerCase().includes(word))) {
      score += 20;
    } else {
      feedback.push("Define a clear objective");
    }

    // Context
    if (
      prompt.toLowerCase().includes("for") ||
      prompt.toLowerCase().includes("using") ||
      prompt.toLowerCase().includes("with")
    ) {
      score += 20;
    } else {
      feedback.push("Add context and requirements");
    }

    // Specificity
    if (prompt.split(" ").length > 15) {
      score += 20;
    } else {
      feedback.push("Make the prompt more specific");
    }

    // Output format
    if (
      prompt.toLowerCase().includes("format") ||
      prompt.toLowerCase().includes("example") ||
      prompt.toLowerCase().includes("steps")
    ) {
      score += 20;
    } else {
      feedback.push("Mention desired output format");
    }

    return NextResponse.json({
      score,
      feedback,
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}