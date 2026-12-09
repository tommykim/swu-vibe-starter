"use client";

import { EmptyState, MenuCard } from "@/components";
import { useSavedMenus } from "@/lib/use-saved-menus";

export default function SavedPage() {
  const { menus, remove, clear } = useSavedMenus();

  if (menus.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="mb-8 text-center text-2xl font-bold text-zinc-900">
          저장된 메뉴
        </h1>
        <EmptyState
          icon="📋"
          title="저장된 메뉴가 없어요"
          description="추천 결과에서 하트를 누르면 이 목록에 남습니다. 브라우저에만 저장되며, Week 6에서 데이터베이스로 옮깁니다."
          actionLabel="메뉴 추천받으러 가기"
          actionHref="/"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-zinc-900">
          저장된 메뉴 ({menus.length})
        </h1>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("저장된 메뉴를 모두 지울까요?")) {
              clear();
            }
          }}
          className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          전체 삭제
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {menus.map((menu) => (
          <div key={menu.id}>
            <MenuCard
              name={menu.name}
              description={menu.description}
              ingredients={menu.ingredients}
              difficulty={menu.difficulty}
              time={menu.time}
              onSave={() => remove(menu.id)}
              isSaved
            />
            <p className="mt-2 text-center text-xs text-zinc-500">
              {new Date(menu.savedAt).toLocaleDateString("ko-KR")}에 저장됨
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
