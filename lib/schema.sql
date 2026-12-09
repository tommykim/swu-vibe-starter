-- Week 6 Neon 스키마
-- Neon 콘솔의 SQL Editor에 붙여 넣고 실행하세요.
-- 비밀번호 컬럼은 넣지 않았습니다. 로그인 세션은 이 체크포인트에서 스텁입니다.

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS saved_menus (
  id BIGSERIAL PRIMARY KEY,
  user_email TEXT NOT NULL REFERENCES users (email),
  menu_name TEXT NOT NULL,
  description TEXT NOT NULL,
  ingredients TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
