interface CardProps {
  title: string;
  children: React.ReactNode;
  highlight?: boolean;
}

export function Card({ title, children, highlight = false }: CardProps) {
  return (
    <div
      className={`rounded-xl border p-6 transition-shadow hover:shadow-md ${
        highlight
          ? "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950"
          : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
      }`}
    >
      <h3 className="mb-2 font-semibold text-zinc-900 dark:text-white">
        {title}
      </h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{children}</p>
    </div>
  );
}
