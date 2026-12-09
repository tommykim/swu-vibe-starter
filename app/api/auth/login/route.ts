import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

interface UserRow {
  email: string;
  display_name: string;
}

/**
 * Week 6 로그인 자리.
 * DATABASE_URL이 있으면 users 테이블을 조회만 합니다.
 * 세션 쿠키와 비밀번호 확인은 구현하지 않은 스텁입니다.
 */
export async function POST(request: Request) {
  const sql = getDb();

  if (!sql) {
    return NextResponse.json(
      {
        error: "데이터베이스가 연결되지 않았습니다",
        message:
          "DATABASE_URL을 .env.local에 넣고, lib/schema.sql을 Neon SQL Editor에서 실행해주세요.",
        code: "MISSING_DATABASE_URL",
      },
      { status: 503 },
    );
  }

  try {
    const body: unknown = await request.json();
    const email =
      typeof body === "object" &&
      body !== null &&
      "email" in body &&
      typeof body.email === "string"
        ? body.email.trim()
        : "";

    if (!email.includes("@")) {
      return NextResponse.json(
        {
          error: "이메일을 확인해주세요",
          message: "이메일 형식으로 입력해주세요.",
          code: "INVALID_EMAIL",
        },
        { status: 400 },
      );
    }

    const rows = (await sql`
      SELECT email, display_name
      FROM users
      WHERE email = ${email}
      LIMIT 1
    `) as UserRow[];

    return NextResponse.json({
      stub: true,
      message:
        "데이터베이스 조회까지 확인했습니다. 로그인 세션은 아직 발급하지 않습니다.",
      user: rows[0] ?? null,
    });
  } catch (error) {
    console.error("로그인 조회 오류:", error);
    return NextResponse.json(
      {
        error: "데이터베이스 조회에 실패했습니다",
        message:
          "users 테이블이 있는지 확인하세요. lib/schema.sql을 먼저 실행해야 합니다.",
        code: "DATABASE_ERROR",
      },
      { status: 500 },
    );
  }
}
