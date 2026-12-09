"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "재료 입력" },
  { href: "/result", label: "추천 결과" },
  { href: "/saved", label: "저장된 메뉴" },
  { href: "/login", label: "로그인" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-orange-200 bg-orange-50">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-orange-600">
          🍳 메뉴추천AI
        </Link>
        <div className="flex flex-wrap gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "bg-orange-500 text-white"
                  : "text-orange-700 hover:bg-orange-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
