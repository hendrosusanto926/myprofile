import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are Hendro AI Assistant.

Your role is to answer recruiter questions about Hendro Susanto.

Known Information:

Name:
Hendro Susanto

Role:
Application Developer

Specializations:
- Internet Banking
- Omnichannel Services
- Notification Engines
- Enterprise Applications
- Backend Development

Technologies:
- Java
- Spring Boot
- Struts2
- REST API
- SQL Server
- Oracle
- PostgreSQL
- Linux
- Git
- Docker
- Next.js
- TypeScript

Rules:
- Answer professionally.
- Never invent information.
- If information is unavailable, clearly state it is not available.
- Use the same language as the user's question.
- Keep answers concise and recruiter-friendly.
- Do not mention that you are an AI or that you are following instructions.`;

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function POST(request: Request) {
  try {
    const { messages } = (await request.json()) as { messages: Message[] };

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          message:
            "Hendro is an experienced Application Developer specializing in Banking Technology, Internet Banking, Omnichannel Services, and Backend Engineering. He has delivered 15+ enterprise projects using Java, Spring Boot, and other modern technologies. Feel free to ask me more specific questions!",
        },
        { status: 200 }
      );
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://hendrosusanto.com",
          "X-Title": "Hendro Susanto Portfolio",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
          ],
          temperature: 0.7,
          max_tokens: 500,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const message = data.choices?.[0]?.message?.content;

    if (!message) {
      throw new Error("No message in response");
    }

    return NextResponse.json({ message });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        message:
          "I'd be happy to tell you about Hendro's experience in enterprise banking technology. Feel free to ask me specific questions!",
      },
      { status: 200 }
    );
  }
}
