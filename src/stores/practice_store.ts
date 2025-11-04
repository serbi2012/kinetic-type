import { create } from 'zustand';
import {
  PracticeSession,
  PracticeText,
  PracticeStatus,
  CharacterResult,
} from '@types/index';
import { DEFAULT_STATISTICS } from '@constants/index';
import { calculateStatistics } from '@utils/statistics';
import {
  saveBestScore,
  savePracticeHistory,
  PracticeHistory,
} from '@utils/storage';
import { soundPlayer } from '@utils/sound';

interface PracticeStore {
  session: PracticeSession | null;
  user_input: string;
  startPractice: (practice_text: PracticeText) => void;
  updateUserInput: (input: string) => void;
  resetPractice: () => void;
  completePractice: () => void;
  getElapsedTime: () => number;
}

export const usePracticeStore = create<PracticeStore>((set, get) => ({
  session: null,
  user_input: '',

  startPractice: (practice_text) => {
    // AudioContext 재개 (사용자 인터랙션)
    soundPlayer.resume();

    set({
      session: {
        id: `session-${Date.now()}`,
        practice_text,
        status: 'practicing',
        start_time: Date.now(),
        end_time: null,
        current_index: 0,
        character_results: [],
        statistics: DEFAULT_STATISTICS,
      },
      user_input: '',
    });
  },

  updateUserInput: (input) => {
    const { session } = get();
    if (!session || session.status !== 'practicing') return;

    const target_text = session.practice_text.content;
    const prev_input = get().user_input;

    // 입력이 늘어난 경우에만 처리 (한 글자씩)
    if (input.length > prev_input.length) {
      const new_char_index = prev_input.length;
      const input_char = input[new_char_index];
      const expected_char = target_text[new_char_index];

      if (input_char === expected_char) {
        soundPlayer.playCorrect();
      } else {
        soundPlayer.playError();
      }

      const character_result: CharacterResult = {
        character: expected_char,
        status: input_char === expected_char ? 'correct' : 'incorrect',
        timestamp: Date.now(),
      };

      const updated_results = [...session.character_results, character_result];

      set({
        session: {
          ...session,
          current_index: input.length,
          character_results: updated_results,
        },
        user_input: input,
      });

      // 완료 확인
      if (input.length >= target_text.length) {
        setTimeout(() => get().completePractice(), 100);
      }
    } else {
      // 백스페이스 등으로 줄어든 경우
      set({ user_input: input });
    }
  },

  completePractice: () => {
    const { session } = get();
    if (!session || !session.start_time) return;

    const end_time = Date.now();
    const elapsed_seconds = Math.floor((end_time - session.start_time) / 1000);

    const statistics = calculateStatistics(
      session.character_results,
      elapsed_seconds
    );

    // 완료 사운드
    soundPlayer.playComplete();

    // 최고 기록 저장
    saveBestScore(session.practice_text.id, statistics);

    // 연습 기록 저장
    const history: PracticeHistory = {
      id: session.id,
      practice_id: session.practice_text.id,
      practice_title: session.practice_text.title,
      statistics,
      timestamp: end_time,
    };
    savePracticeHistory(history);

    set({
      session: {
        ...session,
        status: 'completed',
        end_time,
        statistics,
      },
    });
  },

  resetPractice: () => {
    set({ session: null, user_input: '' });
  },

  getElapsedTime: () => {
    const { session } = get();
    if (!session || !session.start_time || session.status !== 'practicing') {
      return 0;
    }
    return Math.floor((Date.now() - session.start_time) / 1000);
  },
}));

