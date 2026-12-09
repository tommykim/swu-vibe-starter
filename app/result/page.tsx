"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  EmptyState,
  ErrorMessage,
  LoadingSpinner,
  MenuCard,
} from "@/components";
import { recommendMenus, type Menu } from "@/lib/recommend";
import { useSavedMenus } from "@/lib/use-saved-menus";

function ResultContent() {
  const searchParams = useSearchParams();
  const ingredients = searchParams.get("ingredients");
  const { isSaved, toggle } = useSavedMenus();

  const [menus, setMenus] = useState<Menu[]>([]);
  const [isLoading, setIsLoading] = useState(Boolean(ingredients));
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!ingredients) {
      return;
    }

    let cancelled = false;

    recommendMenus(ingredients)
      .then((next) => {
        if (cancelled) return;
        setMenus(next);
        setError(null);
        setIsLoading(false);
      })
      .catch((caught: unknown) => {
        if (cancelled) return;
        setMenus([]);
        setError(
          caught instanceof Error
            ? caught.message
            : "알 수 없는 오류가 발생했습니다.",
        );
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [ingredients, attempt]);

  if (!ingredients) {
    return (
      <EmptyState
        icon="🥗"
        title="입력된 재료가 없어요"
        description="먼저 냉장고에 있는 재료를 입력해주세요."
        actionLabel="재료 입력하러 가기"
        actionHref="/"
      />
    );
  }

  if (isLoading) {
    return <LoadingSpinner message="메뉴를 고르는 중..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => {
          setIsLoading(true);
          setError(null);
          setAttempt((value) => value + 1);
        }}
      />
    );
  }

  if (menus.length === 0) {
    return (
      <EmptyState
        icon="🍽️"
        title="추천할 메뉴가 없어요"
        description="재료를 쉼표로 구분해 다시 입력해주세요."
        actionLabel="재료 다시 입력"
        actionHref="/"
      />
    );
  }

  return (
    <div>
      <div className="mb-6 rounded-xl bg-orange-100 p-4">
        <p className="text-sm text-orange-800">
          <span className="font-medium">입력한 재료:</span> {ingredients}
        </p>
        <p className="mt-1 text-xs text-orange-700">
          Week 5 예시 메뉴입니다. 재료에 &quot;오류&quot;를 넣으면 에러 화면이
          나옵니다.
        </p>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {menus.map((menu) => (
          <MenuCard
            key={menu.id}
            {...menu}
            onSave={() => toggle(menu)}
            isSaved={isSaved(menu.id)}
          />
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-lg border border-zinc-300 bg-white px-4 py-2 font-medium text-zinc-700 hover:bg-zinc-50"
        >
          다른 재료로 다시 추천받기
        </Link>
        <Link
          href="/saved"
          className="rounded-lg bg-orange-500 px-4 py-2 font-medium text-white hover:bg-orange-600"
        >
          저장된 메뉴 보기
        </Link>
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-8 text-center text-2xl font-bold text-zinc-900">
        추천 메뉴
      </h1>
      <Suspense fallback={<LoadingSpinner message="페이지 로딩 중..." />}>
        <ResultContent />
      </Suspense>
    </div>
  );
}
