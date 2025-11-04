import { PracticeText } from '@types/index';

// 단문 연습 데이터
export const SHORT_PRACTICE_TEXTS: PracticeText[] = [
  {
    id: 'short-1',
    type: 'short',
    title: '기초 - 한글 자음',
    content: '가나다라마바사아자차카타파하',
    difficulty: 'easy',
  },
  {
    id: 'short-2',
    type: 'short',
    title: '기초 - 숫자 연습',
    content: '1234567890 0987654321',
    difficulty: 'easy',
  },
  {
    id: 'short-3',
    type: 'short',
    title: '일상 문장 1',
    content: '안녕하세요. 오늘 날씨가 정말 좋네요.',
    difficulty: 'easy',
  },
  {
    id: 'short-4',
    type: 'short',
    title: '일상 문장 2',
    content: '커피 한 잔의 여유를 즐기는 시간입니다.',
    difficulty: 'medium',
  },
  {
    id: 'short-5',
    type: 'short',
    title: '속담',
    content: '천 리 길도 한 걸음부터 시작한다.',
    difficulty: 'medium',
  },
  {
    id: 'short-6',
    type: 'short',
    title: '영문 기본',
    content: 'The quick brown fox jumps over the lazy dog.',
    difficulty: 'medium',
  },
  {
    id: 'short-7',
    type: 'short',
    title: '특수문자 포함',
    content: '프로그래밍은 재미있다! (정말로 그럴까요?)',
    difficulty: 'hard',
  },
  {
    id: 'short-8',
    type: 'short',
    title: '기술 용어',
    content: 'React, TypeScript, Vite를 사용한 개발',
    difficulty: 'hard',
  },
];

// 장문 연습 데이터
export const LONG_PRACTICE_TEXTS: PracticeText[] = [
  {
    id: 'long-1',
    type: 'long',
    title: '봄의 아침',
    content: `봄날의 아침은 특별합니다. 창문을 열면 따스한 햇살이 방 안으로 스며들고, 
새들의 지저귐이 하루를 시작하게 합니다. 겨울 동안 움츠렸던 마음도 
봄바람에 활짝 펴지는 것 같습니다. 공원을 산책하며 피어나는 꽃들을 
바라보면 자연의 생명력에 감탄하게 됩니다.`,
    difficulty: 'easy',
  },
  {
    id: 'long-2',
    type: 'long',
    title: '독서의 즐거움',
    content: `책을 읽는다는 것은 새로운 세계로의 여행과 같습니다. 
한 권의 책 속에는 저자의 생각과 경험, 그리고 지혜가 담겨 있습니다. 
페이지를 넘길 때마다 우리는 새로운 지식을 습득하고 다양한 관점을 
접하게 됩니다. 독서는 단순히 정보를 얻는 것을 넘어, 우리의 사고를 
확장하고 상상력을 키워주는 소중한 활동입니다.`,
    difficulty: 'medium',
  },
  {
    id: 'long-3',
    type: 'long',
    title: '프로그래밍의 세계',
    content: `프로그래밍은 현대 사회에서 필수적인 기술이 되었습니다. 
코드를 작성한다는 것은 컴퓨터와 대화하는 방법을 배우는 것입니다. 
처음에는 어렵고 복잡해 보이지만, 기본 원리를 이해하고 나면 
무한한 가능성이 열립니다. 작은 프로그램부터 시작해서 점차 
복잡한 시스템을 만들어가는 과정은 매우 보람찹니다. 
디버깅을 통해 문제를 해결하고, 최적화를 통해 성능을 개선하는 
모든 과정이 개발자로서의 성장을 이끕니다.`,
    difficulty: 'hard',
  },
];

// 타이핑 사운드 (웹 오디오 API를 위한 주파수)
export const TYPING_SOUND_FREQUENCIES = {
  KEY_PRESS: 800,
  KEY_CORRECT: 1200,
  KEY_ERROR: 400,
  COMPLETE: 1600,
};

// 타이핑 통계 기본값
export const DEFAULT_STATISTICS = {
  wpm: 0,
  cpm: 0,
  accuracy: 0,
  total_characters: 0,
  correct_characters: 0,
  incorrect_characters: 0,
  elapsed_time: 0,
};

// 앱 설정 기본값
export const DEFAULT_SETTINGS = {
  sound_enabled: true,
  theme: 'light' as const,
  show_keyboard_hint: false,
};

// 타이핑 성능 등급
export const WPM_GRADES = [
  { min: 0, max: 20, grade: '초보', color: '#ef4444' },
  { min: 20, max: 40, grade: '하수', color: '#f59e0b' },
  { min: 40, max: 60, grade: '중수', color: '#eab308' },
  { min: 60, max: 80, grade: '고수', color: '#22c55e' },
  { min: 80, max: 100, grade: '달인', color: '#0ea5e9' },
  { min: 100, max: Infinity, grade: '전설', color: '#8b5cf6' },
];

// 로컬 스토리지 키
export const STORAGE_KEYS = {
  SETTINGS: 'kinetic-type-settings',
  BEST_SCORES: 'kinetic-type-best-scores',
  PRACTICE_HISTORY: 'kinetic-type-history',
};

