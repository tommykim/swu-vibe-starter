# 프로젝트 컨텍스트

이 파일은 Claude가 우리 팀의 프로젝트를 이해하는 데 사용됩니다.
Week 4에 팀원들과 함께 작성하세요.

## 서비스 한 줄 소개

<!-- 예: "냉장고 재료로 만들 수 있는 메뉴를 AI가 추천해주는 서비스" -->

(여기에 작성)

## 기술 스택

- **프레임워크**: Next.js (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **데이터베이스**: Neon Serverless Postgres (Week 6~)
- **AI**: Anthropic Claude API
- **배포**: Vercel (Week 8)

## 폴더 규칙

```
app/           → 페이지와 API 라우트
components/    → 재사용 가능한 UI 컴포넌트
lib/           → 유틸리티 함수, DB 연결 등
public/        → 정적 파일 (이미지 등)
```

## 스타일 기준

### 팀 컬러

<!-- 예: Primary: #3B82F6 (blue-500), Secondary: #10B981 (emerald-500) -->

(여기에 작성)

### 폰트

<!-- 예: 본문 Pretendard, 제목 Noto Sans KR Bold -->

(여기에 작성)

## 코드 리뷰 규칙

<!-- 예:
- PR은 최소 1명의 팀원 승인 후 머지
- 커밋 메시지는 한글로 작성
- 기능 단위로 브랜치 생성 (feature/기능명)
-->

(여기에 작성)

## 하지 말 것

<!-- 프로젝트에서 피해야 할 패턴이나 규칙 -->

- API 키를 코드에 직접 작성하지 않기 (환경변수 사용)
- node_modules 폴더 커밋하지 않기
- .env.local 파일 커밋하지 않기
- (추가 규칙 작성)
