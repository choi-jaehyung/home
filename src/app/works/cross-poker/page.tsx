import type { Metadata } from "next";
import CrossPokerGame from "@/components/CrossPokerGame";

const translations = {
  title: "Cross Poker",
  subtitle: "포커 족보를 단서로 숨겨진 카드를 맞혀라",
  difficulty: "난이도",
  easy: "쉬움",
  medium: "보통",
  hard: "어려움",
  new_game: "새 게임",
  check: "정답 확인",
  hint: "힌트",
  undo: "실행취소",
  reveal_all: "전체 공개",
  correct: "정답!",
  incorrect: "오답",
  correct_message: "축하합니다! 모든 카드를 맞혔습니다.",
  incorrect_message: "틀린 카드가 있습니다. 다시 시도해보세요.",
  select_suit: "무늬",
  select_value: "숫자",
  card_tracker: "카드 현황",
  how_to_play: "게임 방법",
  rules_text: "28장(8~A, 4무늬)에서 25장을 5×5 보드에 배치합니다. 각 행, 열, 대각선은 포커 족보를 이룹니다. 공개된 카드와 족보 단서를 이용해 숨겨진 카드를 맞혀보세요.",
  time: "시간",
  difficulty_select: "난이도 선택",
  start_game: "시작",
  hidden_cards: "숨겨진 카드",
  legend_revealed: "공개됨",
  legend_entered: "입력됨",
  legend_duplicate: "중복!",
  legend_not_used: "없음",
};

export const metadata: Metadata = {
  title: translations.title,
  description: translations.subtitle,
};

export default function CrossPokerPage() {
  return <CrossPokerGame translations={translations} />;
}
