<div align="center">

# ⚡ Kinetic Type

**모던하고 직관적인 한글 타자 연습 웹 애플리케이션**

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18.3-61dafb?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646cff?logo=vite)](https://vitejs.dev/)
[![Zustand](https://img.shields.io/badge/Zustand-4.5-orange)](https://github.com/pmndrs/zustand)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)

<br />

[데모 보기](#-사용-방법) · [기능 소개](#-주요-기능) · [설치 가이드](#-빠른-시작) · [아키텍처](#-아키텍처-설계)

<br />

</div>

---

## 📖 프로젝트 소개

**Kinetic Type**은 React 18, TypeScript 5, Zustand를 활용한 현대적인 타자 연습 웹 애플리케이션입니다. 도메인 중심 설계(DDD)와 계층형 아키텍처를 기반으로 설계되어 높은 확장성과 유지보수성을 제공합니다.

### 🎯 핵심 가치

- **즉각적인 피드백**: 실시간으로 정오답을 확인하며 학습 효과 극대화
- **몰입감 있는 경험**: Web Audio API 기반 사운드 효과로 타이핑 경험 향상
- **정확한 통계 분석**: WPM, CPM, 정확도 등 다양한 지표로 실력 추적
- **깔끔한 사용자 경험**: 불필요한 요소 없이 타이핑에 집중할 수 있는 미니멀한 UI

---

## ✨ 주요 기능

### 타이핑 연습
- ⌨️ **실시간 입력 처리**: 키보드 입력을 즉시 감지하고 검증
- 🎯 **정오답 시각화**: 올바른 문자는 초록색, 틀린 문자는 빨간색으로 표시
- 📝 **다양한 연습 문제**: 8가지 한글 단문 연습 문제 제공
- 🔄 **자동 문장 순환**: 연습 완료 시 다음 문장으로 자동 이동

### 통계 및 분석
- 📊 **실시간 통계**: WPM (분당 단어 수), CPM (분당 문자 수), 정확도 측정
- 🏆 **등급 시스템**: 초보 → 하수 → 중수 → 고수 → 달인 → 전설 (6단계)
- 💾 **기록 관리**: 최고 기록 및 최근 50개 연습 기록 자동 저장
- 📈 **진행률 표시**: 실시간 진행 상황을 프로그레스 바로 시각화

### 사용자 설정
- 🔊 **사운드 효과**: 키 입력, 정답/오답, 완료 시 각각 다른 사운드 재생
- 🎨 **테마 설정**: 라이트/다크 모드 지원 (준비 중)
- ⌨️ **키보드 힌트**: 선택적으로 키보드 가이드 표시/숨김
- 💾 **설정 영속성**: LocalStorage를 통해 설정 자동 저장

---

## 🏗️ 기술 스택

### Frontend Core
| 기술 | 버전 | 역할 |
|-----|------|-----|
| **React** | 18.3.1 | UI 라이브러리 - 컴포넌트 기반 구조 |
| **TypeScript** | 5.5.3 | 타입 안정성 및 개발 생산성 향상 |
| **Vite** | 5.4.5 | 고속 빌드 도구 및 개발 서버 |

### State Management
| 기술 | 버전 | 역할 |
|-----|------|-----|
| **Zustand** | 4.5.5 | 경량 전역 상태 관리 라이브러리 |

### Styling
| 기술 | 버전 | 역할 |
|-----|------|-----|
| **TailwindCSS** | 3.4.11 | 유틸리티 우선 CSS 프레임워크 |
| **PostCSS** | 8.4.45 | CSS 후처리 도구 |
| **Autoprefixer** | 10.4.20 | 브라우저 호환성 자동 처리 |

### Development Tools
| 기술 | 버전 | 역할 |
|-----|------|-----|
| **ESLint** | 8.57.0 | 코드 품질 및 스타일 검사 |
| **@typescript-eslint** | 7.18.0 | TypeScript 전용 린팅 규칙 |

### Web APIs
- **Web Audio API**: 실시간 사운드 생성 및 재생
- **LocalStorage API**: 클라이언트 사이드 데이터 영속성

---

## 🚀 빠른 시작

### 시스템 요구사항

- **Node.js**: 18.0 이상
- **npm**: 9.0 이상 (또는 yarn, pnpm)

### 설치 및 실행

```bash
# 1. 저장소 클론
git clone https://github.com/your-username/kinetic-type.git
cd kinetic-type

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm run dev
```

개발 서버가 실행되면 브라우저에서 http://localhost:5173 으로 접속하세요.

### 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 로컬 미리보기
npm run preview

# 린팅 검사
npm run lint
```

빌드된 파일은 `dist/` 디렉토리에 생성됩니다.

---

## 📁 프로젝트 구조

```
kinetic-type/
├── src/
│   ├── components/              # 컴포넌트 계층
│   │   ├── common/              # 재사용 가능한 공통 UI 컴포넌트
│   │   │   ├── Badge.tsx        # 배지 컴포넌트 (등급, 상태 표시)
│   │   │   ├── Button.tsx       # 버튼 컴포넌트 (variant 지원)
│   │   │   ├── Card.tsx         # 카드 컨테이너
│   │   │   ├── IconButton.tsx   # 아이콘 버튼 (설정 등)
│   │   │   └── ProgressBar.tsx  # 진행률 표시 바
│   │   └── features/            # 도메인 특화 컴포넌트
│   │       ├── ResultModal.tsx  # 결과 모달 (완료 시 표시)
│   │       ├── SettingsModal.tsx # 설정 모달
│   │       ├── SettingsPanel.tsx # 설정 패널 UI
│   │       ├── StatisticsDisplay.tsx # 통계 표시
│   │       ├── TimerDisplay.tsx # 타이머 표시
│   │       └── TypingDisplay.tsx # 타이핑 영역 메인 컴포넌트
│   │
│   ├── pages/                   # 페이지 컴포넌트
│   │   └── Home.tsx             # 메인 홈 페이지
│   │
│   ├── hooks/                   # 커스텀 React 훅
│   │   ├── useKeyboard.ts       # 키보드 이벤트 처리
│   │   ├── useTimer.ts          # 타이머 로직
│   │   └── useTyping.ts         # 타이핑 입력 처리 로직
│   │
│   ├── stores/                  # Zustand 상태 관리
│   │   ├── practice_store.ts    # 연습 세션 상태 관리
│   │   └── settings_store.ts    # 설정 상태 관리
│   │
│   ├── types/                   # TypeScript 타입 정의
│   │   └── index.ts             # 공통 타입 및 인터페이스
│   │
│   ├── utils/                   # 유틸리티 함수
│   │   ├── sound.ts             # Web Audio API 래퍼
│   │   ├── statistics.ts        # 통계 계산 로직
│   │   └── storage.ts           # LocalStorage 래퍼
│   │
│   ├── constants/               # 상수 정의
│   │   └── index.ts             # 연습 문제 데이터, 기본 설정 등
│   │
│   ├── App.tsx                  # 루트 컴포넌트
│   ├── main.tsx                 # 애플리케이션 진입점
│   └── index.css                # 글로벌 스타일
│
├── public/                      # 정적 파일
├── dist/                        # 빌드 결과물 (생성됨)
├── package.json                 # 프로젝트 설정 및 의존성
├── vite.config.ts               # Vite 설정
├── tsconfig.json                # TypeScript 설정
├── tailwind.config.js           # TailwindCSS 설정
├── postcss.config.js            # PostCSS 설정
├── ARCHITECTURE.md              # 아키텍처 상세 문서
└── README.md                    # 이 파일
```

---

## 🎯 아키텍처 설계

### 계층형 아키텍처

Kinetic Type은 **3계층 아키텍처**를 따릅니다:

```mermaid
graph TB
    subgraph "Presentation Layer"
        A[Pages]
        B[Components]
        C[Common Components]
        D[Feature Components]
    end
    
    subgraph "Domain Layer"
        E[Stores<br/>Zustand]
        F[Custom Hooks]
        G[Types]
    end
    
    subgraph "Infrastructure Layer"
        H[Utils]
        I[Constants]
        J[Web APIs<br/>LocalStorage, Audio]
    end
    
    A --> B
    B --> C
    B --> D
    D --> F
    F --> E
    E --> G
    F --> H
    H --> I
    H --> J
    
    style A fill:#61dafb
    style B fill:#61dafb
    style E fill:#ff9500
    style F fill:#ff9500
    style H fill:#38bdf8
    style J fill:#38bdf8
```

#### 1. Presentation Layer (표현 계층)
- **책임**: 사용자 인터페이스 렌더링 및 이벤트 처리
- **구성요소**:
  - `pages/*`: 라우트별 페이지 컴포넌트
  - `components/common/*`: 재사용 가능한 UI 컴포넌트
  - `components/features/*`: 도메인 특화 컴포넌트

#### 2. Domain Layer (도메인 계층)
- **책임**: 비즈니스 로직 및 상태 관리
- **구성요소**:
  - `stores/*`: Zustand 기반 전역 상태 관리
  - `hooks/*`: 재사용 가능한 비즈니스 로직
  - `types/*`: TypeScript 타입 정의

#### 3. Infrastructure Layer (인프라 계층)
- **책임**: 외부 시스템 연동 및 유틸리티
- **구성요소**:
  - `utils/*`: 순수 함수 유틸리티
  - `constants/*`: 설정 값 및 정적 데이터
  - Web API 래퍼 (LocalStorage, Audio)

### 도메인 중심 설계 (DDD)

프로젝트는 4개의 핵심 도메인으로 구성됩니다:

```mermaid
graph LR
    subgraph "Core Domains"
        A[Typing Domain<br/>타이핑 입력 처리]
        B[Statistics Domain<br/>성능 측정 분석]
        C[Settings Domain<br/>사용자 설정 관리]
        D[Practice Domain<br/>연습 세션 관리]
    end
    
    A -->|provides data| B
    C -->|configures| A
    D -->|manages| A
    D -->|stores results| B
    
    style A fill:#ff6b6b
    style B fill:#4ecdc4
    style C fill:#ffe66d
    style D fill:#95e1d3
```

#### 1. **Typing Domain** (타이핑 도메인)
- **책임**: 키보드 입력 감지 및 검증
- **주요 컴포넌트**: `TypingDisplay.tsx`, `useTyping.ts`, `useKeyboard.ts`
- **핵심 로직**:
  - 실시간 키 입력 감지
  - 입력 문자와 목표 문자 비교
  - 정답/오답 판별 및 시각화

#### 2. **Statistics Domain** (통계 도메인)
- **책임**: 타이핑 성능 측정 및 분석
- **주요 모듈**: `statistics.ts`, `StatisticsDisplay.tsx`
- **측정 지표**:
  - **WPM** (Words Per Minute): `(글자수 / 5) / 분`
  - **CPM** (Characters Per Minute): `글자수 / 분`
  - **정확도**: `(정답수 / 전체수) × 100%`
  - **등급**: WPM 기반 6단계 (초보~전설)

#### 3. **Settings Domain** (설정 도메인)
- **책임**: 사용자 설정 관리 및 영속화
- **주요 컴포넌트**: `settings_store.ts`, `SettingsPanel.tsx`, `storage.ts`
- **관리 항목**: 사운드 on/off, 테마, 키보드 힌트

#### 4. **Practice Domain** (연습 도메인)
- **책임**: 연습 문제 관리 및 세션 처리
- **주요 컴포넌트**: `practice_store.ts`, `constants/index.ts`
- **세션 라이프사이클**: `idle` → `practicing` → `completed`

### 상태 관리 전략

**Zustand**를 선택한 이유:
1. **경량**: Redux 대비 보일러플레이트 최소화 (~200 lines vs ~1000 lines)
2. **간단한 API**: 학습 곡선이 낮아 빠른 개발 가능
3. **TypeScript 지원**: 완벽한 타입 추론
4. **React 통합**: Hooks 기반으로 자연스러운 사용

#### Store 구조

**practice_store.ts** - 연습 세션 상태
```typescript
{
  session: PracticeSession | null,        // 현재 세션 정보
  user_input: string,                     // 사용자 입력
  startPractice: (text) => void,          // 연습 시작
  updateUserInput: (input) => void,       // 입력 업데이트
  completePractice: () => void,           // 연습 완료 처리
  resetPractice: () => void,              // 초기화
  getElapsedTime: () => number            // 경과 시간 조회
}
```

**settings_store.ts** - 설정 상태
```typescript
{
  settings: AppSettings,                  // 현재 설정
  practice_count_goal: number,            // 연습 목표 횟수
  updateSettings: (updates) => void,      // 설정 업데이트
  toggleSound: () => void,                // 사운드 토글
  toggleTheme: () => void,                // 테마 토글
  toggleKeyboardHint: () => void,         // 키보드 힌트 토글
  setPracticeCountGoal: (n) => void,      // 목표 설정
  loadSettings: () => void                // 저장된 설정 불러오기
}
```

### 데이터 흐름

#### 타이핑 세션 플로우

```mermaid
sequenceDiagram
    participant User
    participant TypingDisplay
    participant PracticeStore
    participant SoundPlayer
    participant Statistics
    participant Storage

    User->>TypingDisplay: 연습 시작 클릭
    TypingDisplay->>PracticeStore: startPractice(text)
    PracticeStore->>PracticeStore: 세션 생성 (status: practicing)
    
    loop 각 키 입력마다
        User->>TypingDisplay: 키 입력
        TypingDisplay->>PracticeStore: updateUserInput(input)
        PracticeStore->>PracticeStore: 정답/오답 판별
        
        alt 정답인 경우
            PracticeStore->>SoundPlayer: playCorrect()
        else 오답인 경우
            PracticeStore->>SoundPlayer: playError()
        end
        
        PracticeStore->>PracticeStore: character_results 업데이트
        PracticeStore->>TypingDisplay: 상태 변경 알림
    end
    
    PracticeStore->>PracticeStore: completePractice()
    PracticeStore->>Statistics: calculateStatistics()
    Statistics-->>PracticeStore: 통계 결과
    PracticeStore->>SoundPlayer: playComplete()
    PracticeStore->>Storage: saveBestScore()
    PracticeStore->>Storage: savePracticeHistory()
    PracticeStore->>TypingDisplay: 결과 모달 표시
```

#### 설정 동기화 플로우

```mermaid
sequenceDiagram
    participant User
    participant SettingsPanel
    participant SettingsStore
    participant SoundPlayer
    participant LocalStorage

    User->>SettingsPanel: 사운드 토글 클릭
    SettingsPanel->>SettingsStore: toggleSound()
    SettingsStore->>SettingsStore: settings 상태 업데이트
    SettingsStore->>LocalStorage: saveSettings(new_settings)
    SettingsStore->>SoundPlayer: setEnabled(sound_enabled)
    SettingsStore->>SettingsPanel: 상태 변경 알림
    SettingsPanel->>User: UI 업데이트
```

---

## 📊 핵심 기능 상세

### 1. 실시간 타이핑 통계

#### WPM (Words Per Minute) 계산
```typescript
// 한글 기준: 5글자 = 1단어
const wpm = (total_characters / 5) / (elapsed_time / 60)
```

#### CPM (Characters Per Minute) 계산
```typescript
const cpm = total_characters / (elapsed_time / 60)
```

#### 정확도 계산
```typescript
const accuracy = (correct_characters / total_characters) * 100
```

#### 등급 시스템

| 등급 | WPM 범위 | 배지 색상 |
|-----|---------|----------|
| 🏆 전설 | 200+ | 보라색 |
| 💎 달인 | 150-199 | 파란색 |
| ⭐ 고수 | 100-149 | 초록색 |
| 🔥 중수 | 50-99 | 노란색 |
| 📝 하수 | 20-49 | 주황색 |
| 🌱 초보 | 0-19 | 회색 |

### 2. 사운드 시스템

Web Audio API를 사용한 실시간 사운드 생성:

```typescript
// sound.ts - 사운드 플레이어 구조
class SoundPlayer {
  private audioContext: AudioContext
  private enabled: boolean
  
  playCorrect()   // 정답 사운드 (부드러운 톤)
  playError()     // 오답 사운드 (날카로운 톤)
  playComplete()  // 완료 멜로디 (상승하는 3음계)
}
```

### 3. 데이터 영속성

LocalStorage를 활용한 클라이언트 사이드 저장:

```typescript
// 저장되는 데이터 구조
{
  // 사용자 설정
  settings: {
    sound_enabled: boolean,
    theme: 'light' | 'dark',
    show_keyboard_hint: boolean
  },
  
  // 최고 기록 (연습 문제별)
  best_scores: {
    [practice_id]: {
      wpm: number,
      cpm: number,
      accuracy: number,
      timestamp: number
    }
  },
  
  // 최근 연습 기록 (최대 50개)
  practice_history: Array<{
    id: string,
    practice_id: string,
    statistics: TypingStatistics,
    timestamp: number
  }>
}
```

---

## 🎨 코딩 컨벤션

### 네이밍 규칙

| 요소 | 규칙 | 예시 |
|-----|-----|------|
| 컴포넌트 파일 | PascalCase.tsx | `Button.tsx`, `TypingDisplay.tsx` |
| Hook 파일 | camelCase.ts | `useTyping.ts`, `useKeyboard.ts` |
| 변수명 | snake_case | `user_input`, `elapsed_time` |
| 함수명 | camelCase | `calculateWpm()`, `handleKeyPress()` |
| 상수명 | UPPER_SNAKE_CASE | `DEFAULT_SETTINGS`, `MAX_HISTORY` |
| 유틸리티 파일 | snake_case.ts | `statistics.ts`, `storage.ts` |

### 코드 스타일

```typescript
// ✅ 좋은 예시
const user_name = 'John';
const calculate_total = (items: Item[]) => { ... };

// ❌ 나쁜 예시
const userName = 'John';
const CalculateTotal = (items: Item[]) => { ... };
```

### 설계 원칙

1. **단일 책임 원칙 (SRP)**
   - 각 함수/컴포넌트는 하나의 책임만 담당
   - 예: `calculateWpm()`, `calculateCpm()`, `calculateAccuracy()` 분리

2. **재사용성**
   - 공통 UI는 `components/common/`에 분리
   - 비즈니스 로직은 커스텀 훅으로 추출

3. **타입 안정성**
   - 모든 함수에 명시적 타입 지정
   - `any` 타입 사용 지양

4. **순수 함수**
   - 유틸리티는 side effect 없는 순수 함수로 작성
   - 테스트 가능성 향상

---

## 🎮 사용 가이드

### 기본 사용법

1. **앱 실행**: 페이지 로드 시 자동으로 첫 번째 연습 문장 표시
2. **타이핑 시작**: 아무 키나 입력하면 즉시 타이머 시작
3. **진행 상황 확인**: 상단에 실시간 WPM, CPM, 정확도 표시
4. **결과 확인**: 문장 완료 시 결과 모달 자동 표시
5. **다음 문장**: "다음 문장" 버튼 클릭 또는 "다시 도전"

### 설정 변경

1. 우측 상단 설정 버튼 (⚙️) 클릭
2. 원하는 설정 토글:
   - 🔊 사운드 on/off
   - 🎨 테마 변경 (준비 중)
   - ⌨️ 키보드 힌트 표시/숨김
3. 설정은 자동으로 저장됨

### 키보드 단축키

| 키 | 동작 |
|---|-----|
| `아무 키` | 타이핑 시작 |
| `Backspace` | 입력 취소 (현재 비활성화) |
| `Esc` | 모달 닫기 |

---

## 🔧 커스터마이징

### 새로운 연습 문제 추가

`src/constants/index.ts` 파일을 수정하세요:

```typescript
export const SHORT_PRACTICE_TEXTS: PracticeText[] = [
  {
    id: 'custom-1',
    type: 'short',
    title: '나만의 연습 문제',
    content: '여기에 원하는 연습 문장을 입력하세요',
    difficulty: 'easy',
  },
  // ... 기존 문제들
];
```

### 등급 기준 변경

`src/utils/statistics.ts` 파일에서 등급 임계값을 수정하세요:

```typescript
export const getRank = (wpm: number): Rank => {
  if (wpm >= 200) return { name: '전설', color: 'purple' };
  if (wpm >= 150) return { name: '달인', color: 'blue' };
  if (wpm >= 100) return { name: '고수', color: 'green' };
  // ... 원하는 기준으로 변경
};
```

### TailwindCSS 테마 커스터마이징

`tailwind.config.js` 파일을 수정하세요:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          // ... 원하는 색상 팔레트
          900: '#0c4a6e',
        },
      },
    },
  },
};
```

---

## 📈 성능 최적화

### 적용된 최적화

1. **메모이제이션**
   - 불필요한 리렌더링 방지
   - React.memo 적용 고려 사항 존재

2. **이벤트 최적화**
   - 키보드 이벤트 리스너는 필요할 때만 등록
   - useEffect 의존성 배열 최적화

3. **빌드 최적화**
   - Vite의 빠른 HMR (Hot Module Replacement)
   - Tree-shaking으로 불필요한 코드 제거
   - 코드 스플리팅 준비 (라우팅 추가 시)

4. **렌더링 최적화**
   - Virtual DOM 활용
   - 상태 업데이트 최소화

### 성능 지표

- **초기 로딩**: < 1초
- **타이핑 반응 속도**: < 50ms
- **빌드 크기**: < 200KB (gzip)

---

## 🚀 향후 로드맵

### Phase 1: 기능 확장
- [ ] 장문 연습 모드 추가
- [ ] 코드 타이핑 연습 모드 (프로그래밍 언어)
- [ ] 난이도별 필터링
- [ ] 커스텀 연습 문제 추가 기능

### Phase 2: UX 개선
- [ ] 다크 모드 완전 구현
- [ ] 애니메이션 효과 추가
- [ ] 모바일 반응형 최적화
- [ ] 키보드 시각화

### Phase 3: 소셜 기능
- [ ] 리더보드 시스템
- [ ] 사용자 프로필
- [ ] 친구 대결 모드
- [ ] 소셜 공유 기능

### Phase 4: AI & 분석
- [ ] AI 기반 약점 분석
- [ ] 개인화된 연습 추천
- [ ] 타이핑 패턴 분석
- [ ] 진척도 그래프

### Phase 5: PWA & 확장
- [ ] PWA 변환 (오프라인 지원)
- [ ] 다국어 지원 (i18n)
- [ ] 멀티플레이어 모드
- [ ] 브라우저 확장 프로그램

---

## 🤝 기여하기

프로젝트에 기여하고 싶으신가요? 환영합니다! 🎉

### 기여 방법

1. **Fork** the Project
2. Create your Feature Branch
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. Commit your Changes
   ```bash
   git commit -m 'feat: Add some AmazingFeature'
   ```
4. Push to the Branch
   ```bash
   git push origin feature/AmazingFeature
   ```
5. Open a **Pull Request**

### 커밋 메시지 컨벤션

```
feat: 새로운 기능 추가
fix: 버그 수정
docs: 문서 수정
style: 코드 포맷팅, 세미콜론 누락 등
refactor: 코드 리팩토링
test: 테스트 코드 추가
chore: 빌드 작업, 패키지 매니저 설정 등
```

### 코드 리뷰 기준

- [ ] 네이밍 컨벤션 준수
- [ ] TypeScript 타입 안정성
- [ ] 단일 책임 원칙 준수
- [ ] 적절한 주석 및 문서화
- [ ] 린트 에러 없음

---

## 🐛 이슈 리포팅

버그를 발견하셨나요? [Issues](https://github.com/your-username/kinetic-type/issues)에 등록해주세요!

### 이슈 템플릿

```markdown
## 버그 설명
간단한 버그 설명

## 재현 방법
1. '...'로 이동
2. '...'를 클릭
3. 아래로 스크롤
4. 에러 확인

## 예상 동작
무엇이 일어나야 하는지 설명

## 스크린샷
가능하다면 스크린샷 첨부

## 환경
- OS: [예: Windows 10]
- Browser: [예: Chrome 120]
- Version: [예: 1.0.0]
```

---

## 📝 라이선스

이 프로젝트는 **MIT License** 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

```
MIT License

Copyright (c) 2024 Kinetic Type

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 🙏 감사의 말

이 프로젝트는 다음 오픈소스 프로젝트들의 도움을 받았습니다:

- [React](https://react.dev/) - A JavaScript library for building user interfaces
- [TypeScript](https://www.typescriptlang.org/) - JavaScript with syntax for types
- [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- [Zustand](https://github.com/pmndrs/zustand) - Bear necessities for state management
- [TailwindCSS](https://tailwindcss.com/) - A utility-first CSS framework

---

## 📞 연락처

프로젝트 관리자: **Your Name**

- 📧 Email: your.email@example.com
- 🐙 GitHub: [@your-username](https://github.com/your-username)
- 💼 LinkedIn: [Your Name](https://linkedin.com/in/your-profile)

프로젝트 링크: [https://github.com/your-username/kinetic-type](https://github.com/your-username/kinetic-type)

---

## 📚 추가 문서

- [아키텍처 상세 문서](ARCHITECTURE.md) - 설계 원칙 및 구조 상세 설명
- [API 문서](docs/API.md) - 내부 API 및 함수 레퍼런스 (준비 중)
- [스타일 가이드](docs/STYLE_GUIDE.md) - 코딩 스타일 상세 가이드 (준비 중)

---

<div align="center">

**Made with ❤️ using React + TypeScript + Vite**

⭐ 이 프로젝트가 마음에 드셨다면 Star를 눌러주세요! ⭐

[⬆ 맨 위로 돌아가기](#-kinetic-type)

</div>

