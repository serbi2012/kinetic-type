import { STORAGE_KEYS } from '@constants/index';
import { AppSettings, TypingStatistics } from '@types/index';

/**
 * 로컬 스토리지에 데이터 저장
 */
export function saveToStorage<T>(key: string, data: T): void {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(key, serialized);
  } catch (error) {
    console.error('로컬 스토리지 저장 실패:', error);
  }
}

/**
 * 로컬 스토리지에서 데이터 불러오기
 */
export function loadFromStorage<T>(key: string, default_value: T): T {
  try {
    const serialized = localStorage.getItem(key);
    if (serialized === null) return default_value;
    return JSON.parse(serialized) as T;
  } catch (error) {
    console.error('로컬 스토리지 불러오기 실패:', error);
    return default_value;
  }
}

/**
 * 설정 저장
 */
export function saveSettings(settings: AppSettings): void {
  saveToStorage(STORAGE_KEYS.SETTINGS, settings);
}

/**
 * 설정 불러오기
 */
export function loadSettings(default_settings: AppSettings): AppSettings {
  return loadFromStorage(STORAGE_KEYS.SETTINGS, default_settings);
}

/**
 * 최고 기록 저장
 */
export function saveBestScore(
  practice_id: string,
  statistics: TypingStatistics
): void {
  const best_scores = loadFromStorage<Record<string, TypingStatistics>>(
    STORAGE_KEYS.BEST_SCORES,
    {}
  );

  const current_best = best_scores[practice_id];

  // 새로운 기록이 더 좋으면 업데이트
  if (
    !current_best ||
    statistics.wpm > current_best.wpm ||
    (statistics.wpm === current_best.wpm &&
      statistics.accuracy > current_best.accuracy)
  ) {
    best_scores[practice_id] = statistics;
    saveToStorage(STORAGE_KEYS.BEST_SCORES, best_scores);
  }
}

/**
 * 최고 기록 불러오기
 */
export function loadBestScore(
  practice_id: string
): TypingStatistics | null {
  const best_scores = loadFromStorage<Record<string, TypingStatistics>>(
    STORAGE_KEYS.BEST_SCORES,
    {}
  );
  return best_scores[practice_id] || null;
}

/**
 * 연습 기록 저장
 */
export interface PracticeHistory {
  id: string;
  practice_id: string;
  practice_title: string;
  statistics: TypingStatistics;
  timestamp: number;
}

export function savePracticeHistory(history: PracticeHistory): void {
  const all_history = loadFromStorage<PracticeHistory[]>(
    STORAGE_KEYS.PRACTICE_HISTORY,
    []
  );

  // 최근 50개만 유지
  const updated_history = [history, ...all_history].slice(0, 50);
  saveToStorage(STORAGE_KEYS.PRACTICE_HISTORY, updated_history);
}

/**
 * 연습 기록 불러오기
 */
export function loadPracticeHistory(): PracticeHistory[] {
  return loadFromStorage<PracticeHistory[]>(
    STORAGE_KEYS.PRACTICE_HISTORY,
    []
  );
}

