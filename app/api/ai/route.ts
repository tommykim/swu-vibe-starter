import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error: "API 키가 설정되지 않았습니다",
        message:
          "ANTHROPIC_API_KEY 환경변수를 .env.local 파일에 설정해주세요.",
        code: "MISSING_API_KEY",
      },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { prompt, maxTokens = 1024 } = body;

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        {
          error: "잘못된 요청입니다",
          message: "prompt 필드가 필요합니다.",
          code: "INVALID_REQUEST",
        },
        { status: 400 }
      );
    }

    const anthropic = new Anthropic({
      apiKey,
    });

    // 모델 ID: https://platform.claude.com/docs/en/models/overview
    // claude-sonnet-5-5 는 thinking 필드를 생략하면 adaptive thinking이 켜진다.
    // 예제는 텍스트만 받도록 between_tools 로 사전 사고를 끈다.
    // (thinking: { type: "disabled" } 는 이 모델에서 400 오류)
    const response = await anthropic.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: maxTokens,
      thinking: { type: "between_tools" },
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const textContent = response.content.find((block) => block.type === "text");
    const text = textContent?.type === "text" ? textContent.text : "";

    return NextResponse.json({
      success: true,
      response: text,
      usage: {
        input_tokens: response.usage.input_tokens,
        output_tokens: response.usage.output_tokens,
      },
    });
  } catch (error) {
    console.error("Claude API 오류:", error);

    if (error instanceof Anthropic.APIError) {
      return NextResponse.json(
        {
          error: "Claude API 오류",
          message: error.message,
          code: error.status?.toString() ?? "API_ERROR",
        },
        { status: error.status ?? 500 }
      );
    }

    return NextResponse.json(
      {
        error: "서버 오류가 발생했습니다",
        message: "잠시 후 다시 시도해주세요.",
        code: "INTERNAL_ERROR",
      },
      { status: 500 }
    );
  }
}
