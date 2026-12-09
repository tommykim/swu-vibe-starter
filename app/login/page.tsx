"use client";

import { useState } from "react";
import { Button } from "@/components";

interface LoginResult {
  error?: string;
  message?: string;
  stub?: boolean;
  user?: { email: string; display_name: string } | null;
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LoginResult | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as LoginResult;
      setResult(data);
    } catch {
      setResult({
        error: "요청에 실패했습니다",
        message: "잠시 후 다시 시도해주세요.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <h1 className="mb-2 text-center text-2xl font-bold text-zinc-900">
        로그인
      </h1>
      <p className="mb-8 text-center text-sm text-zinc-600">
        Week 6 스텁입니다. 이메일로 users 테이블만 조회하고, 세션은 만들지
        않습니다.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-2 block font-medium text-zinc-700">
            이메일
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="student@swu.ac.kr"
            className="w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-zinc-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
            disabled={isLoading}
          />
        </div>
        <Button type="submit" disabled={isLoading || email.trim() === ""}>
          {isLoading ? "확인 중..." : "이메일 확인"}
        </Button>
      </form>

      {result && (
        <div
          className={`mt-6 rounded-xl border p-4 text-sm ${
            result.error
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-orange-200 bg-orange-50 text-orange-800"
          }`}
        >
          <p className="font-medium">{result.error ?? "조회 결과"}</p>
          {result.message && <p className="mt-1">{result.message}</p>}
          {result.user && (
            <p className="mt-2">
              {result.user.display_name} ({result.user.email})
            </p>
          )}
          {result.stub && result.user === null && (
            <p className="mt-2">등록된 이메일이 없습니다.</p>
          )}
        </div>
      )}
    </div>
  );
}
