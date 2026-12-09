export type Difficulty = "쉬움" | "보통" | "어려움";

export interface Menu {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  difficulty: Difficulty;
  time: string;
}

/**
 * Week 5 화면용 예시 추천.
 * 실제 Claude 호출은 Week 7 체크포인트에서 이 함수를 교체합니다.
 * 재료에 "오류"가 있으면 에러 화면을 확인할 수 있습니다.
 */
export async function recommendMenus(raw: string): Promise<Menu[]> {
  await new Promise((resolve) => setTimeout(resolve, 700));

  if (raw.includes("오류")) {
    throw new Error(
      "추천을 가져오지 못했습니다. 네트워크를 확인한 뒤 다시 시도해주세요.",
    );
  }

  const ingredients = raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (ingredients.length === 0) {
    return [];
  }

  const label = ingredients.slice(0, 3).join("·");

  return [
    {
      id: "bokkeumbap",
      name: `${label} 볶음밥`,
      description: "있는 재료를 밥에 볶아 만드는 한 그릇 메뉴입니다.",
      ingredients,
      difficulty: "쉬움",
      time: "15분",
    },
    {
      id: "rice-bowl",
      name: `${label} 덮밥`,
      description: "재료를 익혀 밥 위에 올리는 메뉴입니다.",
      ingredients,
      difficulty: "보통",
      time: "20분",
    },
    {
      id: "soup",
      name: `${label} 국`,
      description: "재료를 끓여 국으로 만든 메뉴입니다.",
      ingredients,
      difficulty: "쉬움",
      time: "25분",
    },
  ];
}
