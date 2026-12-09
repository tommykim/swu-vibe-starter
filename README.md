# 🚀 서울여대 바이브코딩 실습 - 팀 스타터

AI 웹서비스 MVP를 만들어보는 팀 프로젝트 템플릿입니다.

## 📋 이 템플릿 사용하기

### 1. 템플릿으로 새 저장소 만들기

1. 이 페이지 상단의 **"Use this template"** 버튼 클릭
2. **"Create a new repository"** 선택
3. 저장소 이름 입력 (예: `team-01-menu-ai`)
4. **Private** 선택 후 생성

### 2. 팀원 초대하기

1. 생성된 저장소의 **Settings** → **Collaborators** 이동
2. **Add people** 클릭
3. 팀원의 GitHub 아이디 입력 후 초대
4. 팀원이 초대 수락

> ⚠️ **중요**: 각 팀원은 자신의 GitHub 계정으로 커밋해야 합니다.

### 3. 로컬 개발 환경 설정

```bash
# 저장소 클론
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO

# 의존성 설치
npm install

# 환경변수 설정
cp .env.example .env.local
# .env.local 파일을 열어 API 키 입력

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 🔑 환경변수 설정

`.env.local` 파일에 다음 값을 설정하세요:

| 변수명 | 설명 | 필요 시점 |
|--------|------|----------|
| `ANTHROPIC_API_KEY` | Claude API 키 | Week 4~ |
| `DATABASE_URL` | Neon DB 연결 문자열 | Week 6~ |

### API 키 발급 방법

**Claude API 키**:
1. [Anthropic Console](https://console.anthropic.com/) 접속
2. API Keys 메뉴에서 새 키 생성
3. `.env.local`의 `ANTHROPIC_API_KEY`에 붙여넣기

**Neon Database** (Week 6):
1. [Neon](https://neon.tech/) 가입
2. 새 프로젝트 생성
3. Connection String 복사
4. `.env.local`의 `DATABASE_URL`에 붙여넣기

## 📁 폴더 구조

```
team-starter/
├── app/
│   ├── page.tsx          ← 메인 화면
│   └── api/ai/route.ts   ← AI API 연동 (Claude)
├── components/           ← 공통 UI 컴포넌트
│   ├── Card.tsx
│   └── Button.tsx
├── lib/
│   └── db.ts             ← DB 연결 (Week 6)
├── CLAUDE.md             ← 팀이 작성할 프로젝트 맥락
├── .env.example          ← 환경변수 템플릿
└── .env.local            ← 실제 환경변수 (git 제외)
```

## 🎯 주차별 체크포인트

각 체크포인트 브랜치에서 해당 주차의 완성 예시를 확인할 수 있습니다:

| 주차 | 브랜치 | 내용 |
|------|--------|------|
| Week 4 | `checkpoint/week04` | CLAUDE.md 작성, 기본 설정 |
| Week 5 | `checkpoint/week05` | 3개 화면 구성, 네비게이션 |
| Week 6 | `checkpoint/week06` | Neon 스키마, 로그인 조회 스텁 (세션 없음) |
| Week 7 | `checkpoint/week07` | AI API 연동, 시간 초과·실패 처리 |
| Week 8 | `checkpoint/week08` | Vercel 배포 준비 |

```bash
# 체크포인트 브랜치 확인
git checkout checkpoint/week05

# 다시 main으로 돌아가기
git checkout main
```

## 🚀 Vercel에 배포하기 (Week 8)

1. [Vercel](https://vercel.com)에서 GitHub 저장소를 Import 합니다.
2. Framework는 Next.js로 인식됩니다. 빌드 명령은 `npm run build`입니다.
3. Project Settings → Environment Variables에 아래 값을 넣습니다. 값은 저장소에 올리지 않습니다.
   - `ANTHROPIC_API_KEY`
   - `DATABASE_URL`
4. Deploy를 누릅니다.
5. 배포가 끝나면 `/api/health`를 엽니다. 두 환경변수가 들어갔는지만 `true`/`false`로 알려 주고, 키 값은 응답에 없습니다.

로컬 파일 `.env.local`은 Git에 포함되지 않습니다. 배포 환경의 값은 Vercel 화면에서만 관리합니다.

## 🛠️ 사용 가능한 명령어

```bash
npm run dev      # 개발 서버 실행
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
npm run lint     # 코드 린트 검사
```

## 🤖 AI 도구

이 수업에서 쓰는 AI 도구는 **Claude**와 **Claude Code**입니다.

- [Claude](https://claude.ai/) — 대화로 설계와 문장을 다듬을 때
- [Claude Code](https://code.claude.com/) — 저장소 안에서 코드를 고칠 때

## ✏️ 간단한 수정

간단한 파일 수정은 GitHub 웹에서 직접 할 수 있습니다:
1. 수정할 파일 클릭
2. 연필 아이콘(Edit) 클릭
3. 수정 후 "Commit changes" 클릭

## 📚 참고 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [Anthropic Claude API 문서](https://docs.anthropic.com/claude/docs)
- [Neon Serverless Postgres 문서](https://neon.tech/docs)

## 📝 라이선스

MIT License - 교육 목적으로 자유롭게 사용하세요.

---

**서울여자대학교 바이브코딩실습** | Week 4-9 팀 프로젝트
