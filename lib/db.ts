/**
 * Neon Serverless Postgres 연결
 *
 * Week 6에서 데이터베이스와 로그인 기능을 구현할 때 사용합니다.
 * DATABASE_URL이 설정되어 있지 않아도 앱이 크래시되지 않도록 lazy init 패턴을 사용합니다.
 *
 * 사용 예시:
 * ```ts
 * import { getDb } from "@/lib/db";
 *
 * const sql = getDb();
 * if (sql) {
 *   const result = await sql`SELECT * FROM users`;
 * }
 * ```
 */

import { neon, NeonQueryFunction } from "@neondatabase/serverless";

let sqlClient: NeonQueryFunction<boolean, boolean> | null = null;

/**
 * 데이터베이스 연결을 반환합니다.
 * DATABASE_URL이 설정되지 않은 경우 null을 반환합니다.
 */
export function getDb(): NeonQueryFunction<boolean, boolean> | null {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.warn(
      "[db] DATABASE_URL이 설정되지 않았습니다. .env.local에 설정해주세요."
    );
    return null;
  }

  if (!sqlClient) {
    sqlClient = neon(databaseUrl);
  }

  return sqlClient;
}

/**
 * 데이터베이스 연결 상태를 확인합니다.
 */
export async function checkConnection(): Promise<{
  connected: boolean;
  error?: string;
}> {
  const sql = getDb();

  if (!sql) {
    return {
      connected: false,
      error: "DATABASE_URL이 설정되지 않았습니다.",
    };
  }

  try {
    await sql`SELECT 1`;
    return { connected: true };
  } catch (error) {
    return {
      connected: false,
      error: error instanceof Error ? error.message : "알 수 없는 오류",
    };
  }
}
