import { Card } from "@/components/Card";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-zinc-900 dark:to-black">
      <main className="mx-auto max-w-4xl px-6 py-16">
        <header className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-zinc-900 dark:text-white">
            🚀 서울여대 바이브코딩 실습
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            AI 웹서비스 MVP를 만들어보는 팀 프로젝트 스타터
          </p>
        </header>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold text-zinc-800 dark:text-zinc-200">
            📋 다음 단계
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card title="1. CLAUDE.md 작성" highlight>
              팀의 서비스 아이디어와 개발 규칙을 정의하세요.
              Claude가 이 파일을 읽고 맥락을 파악합니다.
            </Card>
            <Card title="2. 환경 설정">
              <code className="rounded bg-zinc-100 px-2 py-1 text-sm dark:bg-zinc-800">
                .env.local
              </code>
              에 API 키를 설정하세요.
            </Card>
            <Card title="3. 화면 구성">
              <code className="rounded bg-zinc-100 px-2 py-1 text-sm dark:bg-zinc-800">
                app/
              </code>
              폴더에 페이지를 추가하세요.
            </Card>
            <Card title="4. AI 연동">
              <code className="rounded bg-zinc-100 px-2 py-1 text-sm dark:bg-zinc-800">
                /api/ai
              </code>
              엔드포인트를 활용해 Claude API를 호출하세요.
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-semibold text-zinc-800 dark:text-zinc-200">
            📁 폴더 구조
          </h2>
          <div className="rounded-lg bg-zinc-900 p-6 font-mono text-sm text-zinc-100">
            <pre>{`team-starter/
├── app/
│   ├── page.tsx          ← 메인 화면 (지금 보고 있는 페이지)
│   └── api/ai/route.ts   ← AI API 연동 (Claude)
├── components/           ← 공통 UI 컴포넌트
├── lib/db.ts             ← DB 연결 (Week 6)
├── CLAUDE.md             ← 팀이 작성할 프로젝트 맥락
└── .env.local            ← 환경변수 (git에 올리지 않음)`}</pre>
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-semibold text-zinc-800 dark:text-zinc-200">
            🔗 참고 자료
          </h2>
          <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
            <li>
              •{" "}
              <a
                href="https://nextjs.org/docs"
                className="text-blue-600 hover:underline dark:text-blue-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                Next.js 공식 문서
              </a>
            </li>
            <li>
              •{" "}
              <a
                href="https://docs.anthropic.com/claude/docs"
                className="text-blue-600 hover:underline dark:text-blue-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                Anthropic Claude API 문서
              </a>
            </li>
            <li>
              •{" "}
              <a
                href="https://neon.tech/docs"
                className="text-blue-600 hover:underline dark:text-blue-400"
                target="_blank"
                rel="noopener noreferrer"
              >
                Neon Serverless Postgres 문서
              </a>
            </li>
          </ul>
        </section>

        <footer className="mt-16 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500 dark:border-zinc-800">
          서울여자대학교 바이브코딩실습 | Week 4-9 팀 프로젝트
        </footer>
      </main>
    </div>
  );
}
