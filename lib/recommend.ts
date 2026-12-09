export type Difficulty = "쉬움" | "보통" | "어려움";

export interface Menu {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  difficulty: Difficulty;
  time: string;
}

const TIMEOUT_MS = 20_000;
const DIFFICULTIES: Difficulty[] = ["쉬움", "보통", "어려움"];

function buildPrompt(ingredients: string[]) {
  return [
    "냉장고 재료로 만들 수 있는 메뉴 3개를 추천해줘.",
    `재료: ${ingredients.join(", ")}`,
    "설명은 한국어 한 문장으로 써.",
    "아래 JSON 배열만 출력해. 마크다운이나 다른 문장은 넣지 마.",
    '[{"id":"slug","name":"메뉴 이름","description":"한 문장","ingredients":["재료"],"difficulty":"쉬움","time":"15분"}]',
    'difficulty는 "쉬움", "보통", "어려움" 중 하나만 사용해.',
  ].join("\n");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeMenu(value: unknown, index: number): Menu {
  if (!isRecord(value)) {
    throw new Error("AI 응답의 메뉴 형식이 올바르지 않습니다.");
  }

  const name = typeof value.name === "string" ? value.name.trim() : "";
  const description =
    typeof value.description === "string" ? value.description.trim() : "";
  const ingredients = Array.isArray(value.ingredients)
    ? value.ingredients.filter((item): item is string => typeof item === "string")
    : [];
  const difficulty = DIFFICULTIES.includes(value.difficulty as Difficulty)
    ? (value.difficulty as Difficulty)
    : "보통";
  const time = typeof value.time === "string" ? value.time : "20분";
  const id =
    typeof value.id === "string" && value.id.trim() !== ""
      ? value.id.trim()
      : `menu-${index + 1}`;

  if (name === "") {
    throw new Error("AI 응답에 메뉴 이름이 없습니다.");
  }

  return { id, name, description, ingredients, difficulty, time };
}

function parseMenus(text: string): Menu[] {
  const match = text.match(/\[[\s\S]*\]/);
  if (!match) {
    throw new Error("AI 응답에서 메뉴 목록을 찾지 못했습니다.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(match[0]);
  } catch {
    throw new Error("AI 응답을 해석하지 못했습니다. 다시 시도해주세요.");
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("추천된 메뉴가 없습니다. 재료를 바꿔 다시 시도해주세요.");
  }

  return parsed.slice(0, 3).map(normalizeMenu);
}

/**
 * 화면에서 Claude API를 호출합니다.
 * 키는 서버 라우트(/api/ai)만 읽고, 브라우저에는 전달되지 않습니다.
 */
export async function recommendMenus(raw: string): Promise<Menu[]> {
  const ingredients = raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (ingredients.length === 0) {
    return [];
  }

  let response: Response;
  try {
    response = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: buildPrompt(ingredients),
        maxTokens: 1500,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      throw new Error(
        "AI 응답이 20초 안에 오지 않았습니다. 다시 시도해주세요.",
      );
    }
    throw new Error("AI 서버에 연결하지 못했습니다. 네트워크를 확인해주세요.");
  }

  const data: unknown = await response.json().catch(() => null);
  const message =
    isRecord(data) && typeof data.message === "string" ? data.message : "";

  if (!response.ok) {
    throw new Error(message || "AI 요청에 실패했습니다.");
  }

  const text =
    isRecord(data) && typeof data.response === "string" ? data.response : "";

  return parseMenus(text);
}
