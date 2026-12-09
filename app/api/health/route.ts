import { connection, NextResponse } from "next/server";

/**
 * 배포 후 환경변수가 들어갔는지만 확인합니다.
 * 키와 연결 문자열 값은 응답에 넣지 않습니다.
 * connection()으로 요청 시점에 읽습니다. 빌드 결과에 값이 고정되지 않습니다.
 */
export async function GET() {
  await connection();

  return NextResponse.json({
    ok: true,
    checks: {
      anthropicApiKey: Boolean(process.env.ANTHROPIC_API_KEY),
      databaseUrl: Boolean(process.env.DATABASE_URL),
    },
  });
}
