# 프로젝트 컨텍스트

이 파일은 Claude가 우리 팀의 프로젝트를 이해하는 데 사용됩니다.

## 서비스 한 줄 소개

냉장고 재료를 입력하면 AI가 만들 수 있는 메뉴 3가지를 추천해주는 서비스

## 기술 스택

- **프레임워크**: Next.js 16 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS 4
- **데이터베이스**: Neon Serverless Postgres (Week 6~)
- **AI**: Anthropic Claude API (claude-sonnet-4-20250514)
- **배포**: Vercel (Week 8)

## 폴더 규칙

```
app/           → 페이지와 API 라우트
  page.tsx     → 메인: 재료 입력 폼
  result/      → 추천 결과 화면
  saved/       → 저장된 메뉴 목록
  api/ai/      → Claude API 연동
components/    → 재사용 가능한 UI 컴포넌트
lib/           → 유틸리티 함수, DB 연결 등
public/        → 정적 파일 (이미지 등)
```

## 스타일 기준

### 팀 컬러

- Primary: #F97316 (orange-500) - 음식/요리 느낌
- Secondary: #22C55E (green-500) - 신선한 재료 느낌
- Background: #FFFBEB (amber-50) - 따뜻한 주방 느낌

### 폰트

- 본문: Pretendard (sans-serif)
- 제목: Noto Sans KR Bold

## 코드 리뷰 규칙

- PR은 최소 1명의 팀원 승인 후 머지
- 커밋 메시지는 한글로 작성 (예: "feat: 메뉴 추천 결과 화면 추가")
- 기능 단위로 브랜치 생성 (예: feature/result-page)
- 머지 전 `npm run build` 성공 필수

## 하지 말 것

- API 키를 코드에 직접 작성하지 않기 (환경변수 사용)
- node_modules 폴더 커밋하지 않기
- .env.local 파일 커밋하지 않기
- 콘솔에 민감한 정보 출력하지 않기
- 한 커밋에 너무 많은 변경사항 넣지 않기
- 테스트 없이 main에 직접 푸시하지 않기
