"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components";

export default function Home() {
  const router = useRouter();
  const [ingredients, setIngredients] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredients.trim()) return;

    setIsLoading(true);

    const params = new URLSearchParams({
      ingredients: ingredients.trim(),
    });

    router.push(`/result?${params.toString()}`);
  };

  const exampleIngredients = ["계란, 파, 밥", "닭가슴살, 양파, 고추장", "두부, 김치, 돼지고기"];

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-3xl font-bold text-zinc-900">
          🍳 냉장고를 털어보자!
        </h1>
        <p className="text-zinc-600">
          냉장고에 있는 재료를 입력하면
          <br />
          AI가 만들 수 있는 메뉴 3가지를 추천해드려요
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="mb-4">
          <label
            htmlFor="ingredients"
            className="mb-2 block font-medium text-zinc-700"
          >
            재료 입력
          </label>
          <textarea
            id="ingredients"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="예: 계란, 파, 밥, 김치..."
            className="h-32 w-full resize-none rounded-xl border border-orange-200 bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
            disabled={isLoading}
          />
        </div>
        <Button
          type="submit"
          disabled={!ingredients.trim() || isLoading}
        >
          {isLoading ? "추천 중..." : "메뉴 추천받기 🚀"}
        </Button>
      </form>

      <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-6">
        <p className="mb-3 text-sm font-medium text-orange-800">
          💡 이런 재료를 입력해보세요
        </p>
        <div className="flex flex-wrap gap-2">
          {exampleIngredients.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => setIngredients(example)}
              className="rounded-full border border-orange-200 bg-white px-3 py-1 text-sm text-orange-700 transition-colors hover:bg-orange-100"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
