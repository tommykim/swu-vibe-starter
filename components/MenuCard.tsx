interface MenuCardProps {
  name: string;
  description: string;
  ingredients: string[];
  difficulty: "쉬움" | "보통" | "어려움";
  time: string;
  onSave?: () => void;
  isSaved?: boolean;
}

export function MenuCard({
  name,
  description,
  ingredients,
  difficulty,
  time,
  onSave,
  isSaved = false,
}: MenuCardProps) {
  const difficultyColor = {
    쉬움: "bg-green-100 text-green-700",
    보통: "bg-yellow-100 text-yellow-700",
    어려움: "bg-red-100 text-red-700",
  };

  return (
    <div className="rounded-xl border border-orange-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-3 flex items-start justify-between">
        <h3 className="text-lg font-bold text-zinc-900">{name}</h3>
        {onSave && (
          <button
            onClick={onSave}
            className={`rounded-full p-2 transition-colors ${
              isSaved
                ? "bg-orange-100 text-orange-500"
                : "bg-zinc-100 text-zinc-400 hover:bg-orange-50 hover:text-orange-400"
            }`}
            aria-label={isSaved ? "저장됨" : "저장하기"}
          >
            {isSaved ? "❤️" : "🤍"}
          </button>
        )}
      </div>
      <p className="mb-4 text-sm text-zinc-600">{description}</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {ingredients.map((ingredient, index) => (
          <span
            key={index}
            className="rounded-full bg-orange-50 px-2 py-1 text-xs text-orange-700"
          >
            {ingredient}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-4 text-sm">
        <span className={`rounded-full px-2 py-1 ${difficultyColor[difficulty]}`}>
          {difficulty}
        </span>
        <span className="text-zinc-500">⏱️ {time}</span>
      </div>
    </div>
  );
}
