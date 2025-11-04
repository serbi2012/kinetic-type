import { TypingStatistics, CharacterResult } from '@types/index';

/**
 * WPM (Words Per Minute) 계산
 * 영문 기준 평균 5글자 = 1 단어
 */
export function calculateWpm(characters: number, seconds: number): number {
  if (seconds === 0) return 0;
  const minutes = seconds / 60;
  const words = characters / 5;
  return Math.round(words / minutes);
}

/**
 * CPM (Characters Per Minute) 계산
 */
export function calculateCpm(characters: number, seconds: number): number {
  if (seconds === 0) return 0;
  const minutes = seconds / 60;
  return Math.round(characters / minutes);
}

/**
 * 정확도 계산
 */
export function calculateAccuracy(
  correct: number,
  total: number
): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100 * 10) / 10; // 소수점 첫째자리
}

/**
 * 문자 결과를 기반으로 통계 계산
 */
export function calculateStatistics(
  character_results: CharacterResult[],
  elapsed_time: number
): TypingStatistics {
  const total_characters = character_results.length;
  const correct_characters = character_results.filter(
    (r) => r.status === 'correct'
  ).length;
  const incorrect_characters = total_characters - correct_characters;

  const wpm = calculateWpm(correct_characters, elapsed_time);
  const cpm = calculateCpm(correct_characters, elapsed_time);
  const accuracy = calculateAccuracy(correct_characters, total_characters);

  return {
    wpm,
    cpm,
    accuracy,
    total_characters,
    correct_characters,
    incorrect_characters,
    elapsed_time,
  };
}

/**
 * 타이핑 등급 가져오기
 */
export function getTypingGrade(wpm: number): {
  grade: string;
  color: string;
} {
  const grades = [
    { min: 0, max: 20, grade: '초보', color: '#ef4444' },
    { min: 20, max: 40, grade: '하수', color: '#f59e0b' },
    { min: 40, max: 60, grade: '중수', color: '#eab308' },
    { min: 60, max: 80, grade: '고수', color: '#22c55e' },
    { min: 80, max: 100, grade: '달인', color: '#0ea5e9' },
    { min: 100, max: Infinity, grade: '전설', color: '#8b5cf6' },
  ];

  const grade_info = grades.find((g) => wpm >= g.min && wpm < g.max);
  return grade_info || grades[0];
}

/**
 * 시간 포맷팅 (초 -> MM:SS)
 */
export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remaining_seconds = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remaining_seconds).padStart(2, '0')}`;
}

/**
 * 날짜 포맷팅
 */
export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

