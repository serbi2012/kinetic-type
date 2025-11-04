# ⚡ Kinetic Type

React + TypeScript + Vite로 제작한 모던한 타자 연습 프로그램입니다.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![Vite](https://img.shields.io/badge/Vite-5.4-purple)

## ✨ 주요 기능

- ✍️ **즉시 타이핑 시작**: 페이지 로드 시 바로 타이핑 연습 가능
- 🔄 **자동 문장 제공**: 8가지 단문 연습이 자동으로 제공
- ⚡ **실시간 통계**: WPM, CPM, 정확도 실시간 측정
- 🎯 **오타 표시**: 틀린 부분을 즉각적으로 시각화
- 🔊 **타이핑 사운드**: 몰입감을 높이는 사운드 효과 (on/off 가능)
- 📊 **성적 기록**: 최고 기록 자동 저장
- 🎨 **미니멀한 UI**: 심플하고 집중력 높은 디자인

## 🚀 시작하기

### 필수 요구사항

- Node.js 18.0 이상
- npm 또는 yarn

### 설치

```bash
# 저장소 클론 (또는 프로젝트 폴더로 이동)
cd kinetic-type

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

개발 서버가 실행되면 브라우저에서 `http://localhost:5173`으로 접속하세요.

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

## 📁 프로젝트 구조

```
kinetic-type/
├── src/
│   ├── components/          # 컴포넌트
│   │   ├── common/          # 공통 UI 컴포넌트
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   └── IconButton.tsx
│   │   └── features/        # 기능별 컴포넌트
│   │       ├── TypingDisplay.tsx
│   │       ├── StatisticsDisplay.tsx
│   │       ├── SettingsPanel.tsx
│   │       └── TimerDisplay.tsx
│   ├── pages/               # 페이지 컴포넌트
│   │   └── Home.tsx         # 통합된 메인 페이지
│   ├── hooks/               # 커스텀 훅
│   │   ├── useTyping.ts
│   │   ├── useTimer.ts
│   │   └── useKeyboard.ts
│   ├── stores/              # 상태 관리 (Zustand)
│   │   ├── settings_store.ts
│   │   └── practice_store.ts
│   ├── types/               # TypeScript 타입 정의
│   │   └── index.ts
│   ├── utils/               # 유틸리티 함수
│   │   ├── statistics.ts
│   │   ├── sound.ts
│   │   └── storage.ts
│   ├── constants/           # 상수 및 설정
│   │   └── index.ts
│   ├── App.tsx              # 메인 앱 컴포넌트
│   ├── main.tsx             # 엔트리 포인트
│   └── index.css            # 글로벌 스타일
├── public/                  # 정적 파일
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## 🏗️ 기술 스택

### 코어
- **React 18.3**: UI 라이브러리
- **TypeScript 5.5**: 타입 안정성
- **Vite 5.4**: 빌드 도구

### 상태 관리
- **Zustand 4.5**: 경량 상태 관리

### 스타일링
- **TailwindCSS 3.4**: 유틸리티 기반 CSS 프레임워크


### 기타
- **Web Audio API**: 타이핑 사운드 효과
- **LocalStorage API**: 설정 및 기록 저장

## 🎯 아키텍처

### 설계 원칙

1. **도메인 중심 설계 (DDD)**
   - Typing Domain: 타이핑 로직
   - Statistics Domain: 통계 계산
   - Settings Domain: 설정 관리
   - Practice Domain: 연습 문제 관리

2. **계층형 아키텍처**
   - Presentation Layer: Components, Pages
   - Domain Layer: Stores, Hooks
   - Infrastructure Layer: Utils, Constants

3. **단일 책임 원칙 (SRP)**
   - 각 컴포넌트와 함수는 하나의 책임만 담당

4. **확장성**
   - 새로운 연습 타입 추가 용이
   - 컴포넌트 재사용성 극대화

### 네이밍 컨벤션

- **컴포넌트**: PascalCase.tsx (예: `Button.tsx`)
- **훅**: camelCase.ts (예: `useTyping.ts`)
- **변수**: snake_case (예: `user_data`)
- **함수**: camelCase (예: `calculateWpm`)
- **유틸리티**: snake_case.ts (예: `statistics.ts`)

## 📊 주요 기능 상세

### 타이핑 통계

- **WPM (Words Per Minute)**: 분당 입력 단어 수
- **CPM (Characters Per Minute)**: 분당 입력 문자 수
- **정확도**: 정답률 (%)
- **등급 시스템**: 초보 → 하수 → 중수 → 고수 → 달인 → 전설

### 사운드 효과

Web Audio API를 사용한 실시간 사운드 생성:
- 키 입력 사운드
- 정답/오답 피드백 사운드
- 완료 멜로디

### 데이터 저장

LocalStorage를 활용한 클라이언트 사이드 저장:
- 사용자 설정 (사운드 on/off 등)
- 최고 기록 (연습별)
- 최근 연습 기록 (최대 50개)

## 🎮 사용 방법

1. 페이지가 로드되면 **자동으로 첫 번째 문장**이 표시됩니다
2. 바로 키보드를 사용해 **타이핑을 시작**하세요
3. 문장을 완료하면 결과가 표시됩니다
4. **"다음 문장 →"** 버튼을 클릭하거나 **"다시 도전"**을 선택하세요
5. 문장은 자동으로 순환되며, 총 8개의 연습 문장이 준비되어 있습니다

## 🎨 커스터마이징

### 새로운 연습 문제 추가

`src/constants/index.ts` 파일에서 연습 문제를 추가할 수 있습니다:

```typescript
export const SHORT_PRACTICE_TEXTS: PracticeText[] = [
  {
    id: 'custom-1',
    type: 'short',
    title: '나만의 연습',
    content: '여기에 연습 문장을 입력하세요',
    difficulty: 'easy',
  },
  // ... 추가 연습 문제
];
```

### 스타일 커스터마이징

`tailwind.config.js`에서 색상, 폰트 등을 수정할 수 있습니다:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // 원하는 색상으로 변경
      },
    },
  },
}
```

## 📈 향후 확장 가능 기능

- 장문 연습 모드 추가
- 난이도별 문장 필터링
- 다국어 지원 (i18n)
- 다크 모드
- PWA 변환
- 리더보드
- 멀티플레이어
- AI 기반 약점 분석

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🙏 감사의 말

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TailwindCSS](https://tailwindcss.com/)
- [Zustand](https://github.com/pmndrs/zustand)

---

Made with ❤️ using React + TypeScript + Vite

