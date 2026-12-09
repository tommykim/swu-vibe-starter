"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Menu } from "@/lib/recommend";

const STORAGE_KEY = "menu-ai-saved";
const CHANGE_EVENT = "menu-ai-saved-change";

export interface SavedMenu extends Menu {
  savedAt: string;
}

function readMenus(): SavedMenu[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]",
    );
    return Array.isArray(parsed) ? (parsed as SavedMenu[]) : [];
  } catch {
    return [];
  }
}

function writeMenus(menus: SavedMenu[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(menus));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * 브라우저 localStorage에 저장한 메뉴.
 * Week 6에서 Neon 테이블로 옮기기 전의 화면용 저장소입니다.
 */
export function useSavedMenus() {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(STORAGE_KEY) ?? "[]",
    () => "[]",
  );

  const menus = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as SavedMenu[]) : [];
    } catch {
      return [];
    }
  }, [raw]);

  const isSaved = (id: string) => menus.some((menu) => menu.id === id);

  const toggle = (menu: Menu) => {
    const current = readMenus();
    const exists = current.some((item) => item.id === menu.id);
    writeMenus(
      exists
        ? current.filter((item) => item.id !== menu.id)
        : [{ ...menu, savedAt: new Date().toISOString() }, ...current],
    );
  };

  const remove = (id: string) => {
    writeMenus(readMenus().filter((menu) => menu.id !== id));
  };

  const clear = () => writeMenus([]);

  return { menus, isSaved, toggle, remove, clear };
}
