// 연습 타입
export type PracticeType = 'short' | 'long';

// 연습 모드 상태
export type PracticeStatus = 'idle' | 'practicing' | 'completed';

// 문자 상태
export type CharacterStatus = 'pending' | 'correct' | 'incorrect' | 'current';

// 연습 문제 데이터
export interface PracticeText {
  id: string;
  type: PracticeType;
  content: string;
  title: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

// 타이핑 통계
export interface TypingStatistics {
  wpm: number; // Words Per Minute
  cpm: number; // Characters Per Minute
  accuracy: number; // 정확도 (%)
  total_characters: number;
  correct_characters: number;
  incorrect_characters: number;
  elapsed_time: number; // 초 단위
}

// 문자 입력 결과
export interface CharacterResult {
  character: string;
  status: CharacterStatus;
  timestamp: number;
}

// 설정
export interface AppSettings {
  sound_enabled: boolean;
  theme: 'light' | 'dark';
  show_keyboard_hint: boolean;
}

// 연습 세션
export interface PracticeSession {
  id: string;
  practice_text: PracticeText;
  status: PracticeStatus;
  start_time: number | null;
  end_time: number | null;
  current_index: number;
  character_results: CharacterResult[];
  statistics: TypingStatistics;
}

