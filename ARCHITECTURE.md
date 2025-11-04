# 프로젝트 아키텍처 문서

## 개요

Kinetic Type은 React 기반의 타자 연습 프로그램으로, 도메인 중심 설계(DDD)와 계층형 아키텍처를 적용한 확장 가능하고 유지보수가 용이한 구조를 가지고 있습니다.

## 핵심 도메인

### 1. Typing Domain (타이핑 도메인)
**책임**: 타이핑 입력 처리 및 검증

**주요 컴포넌트**:
- `TypingDisplay.tsx`: 타이핑 텍스트 렌더링 및 상태 표시
- `useTyping.ts`: 키보드 입력 처리 로직

**핵심 로직**:
- 실시간 키 입력 감지
- 입력 문자와 목표 문자 비교
- 정답/오답 판별
- 현재 진행 상태 추적

### 2. Statistics Domain (통계 도메인)
**책임**: 타이핑 성능 측정 및 분석

**주요 모듈**:
- `statistics.ts`: WPM, CPM, 정확도 계산
- `StatisticsDisplay.tsx`: 통계 정보 시각화

**측정 지표**:
- WPM (Words Per Minute): `(글자수 / 5) / 분`
- CPM (Characters Per Minute): `글자수 / 분`
- 정확도: `(정답수 / 전체수) * 100`
- 등급 시스템: WPM 기반 6단계

### 3. Settings Domain (설정 도메인)
**책임**: 사용자 설정 관리

**주요 컴포넌트**:
- `settings_store.ts`: 설정 상태 관리
- `SettingsPanel.tsx`: 설정 UI
- `storage.ts`: LocalStorage 연동

**관리 항목**:
- 사운드 on/off
- 테마 (light/dark)
- 키보드 힌트 표시 여부

### 4. Practice Domain (연습 도메인)
**책임**: 연습 문제 관리 및 세션 처리

**주요 컴포넌트**:
- `practice_store.ts`: 연습 세션 상태 관리
- `PracticeCard.tsx`: 연습 문제 카드
- `constants/index.ts`: 연습 문제 데이터

**세션 라이프사이클**:
1. `idle`: 대기 상태
2. `practicing`: 연습 중
3. `completed`: 완료

## 계층형 아키텍처

```
┌─────────────────────────────────────┐
│     Presentation Layer              │
│   (Pages, Components)               │
├─────────────────────────────────────┤
│     Domain Layer                    │
│   (Stores, Hooks, Types)            │
├─────────────────────────────────────┤
│     Infrastructure Layer            │
│   (Utils, Constants, API)           │
└─────────────────────────────────────┘
```

### Presentation Layer
- 사용자 인터페이스 담당
- 이벤트 핸들링
- 데이터 시각화

**주요 파일**:
- `pages/*`: 라우트별 페이지
- `components/common/*`: 재사용 가능한 UI
- `components/features/*`: 도메인 특화 컴포넌트

### Domain Layer
- 비즈니스 로직
- 상태 관리
- 타입 정의

**주요 파일**:
- `stores/*`: Zustand 상태 관리
- `hooks/*`: 커스텀 React 훅
- `types/*`: TypeScript 타입 정의

### Infrastructure Layer
- 외부 시스템 연동
- 유틸리티 함수
- 상수 정의

**주요 파일**:
- `utils/*`: 순수 함수
- `constants/*`: 설정 값, 데이터
- Web API 래퍼 (LocalStorage, Audio)

## 상태 관리 전략

### Zustand를 선택한 이유
1. **경량**: Redux 대비 보일러플레이트 최소화
2. **간단한 API**: 학습 곡선 낮음
3. **TypeScript 지원**: 타입 안정성
4. **React와의 통합**: Hooks 기반

### Store 구조

#### settings_store.ts
```typescript
{
  settings: AppSettings;
  updateSettings: (updates) => void;
  toggleSound: () => void;
  toggleTheme: () => void;
  loadSettings: () => void;
}
```

#### practice_store.ts
```typescript
{
  session: PracticeSession | null;
  startPractice: (text) => void;
  handleKeyPress: (key) => void;
  resetPractice: () => void;
  completePractice: () => void;
}
```

## 데이터 흐름

### 타이핑 세션 플로우
1. 사용자가 연습 문제 선택
2. `startPractice()` 호출 → 세션 생성
3. 키보드 이벤트 리스너 활성화
4. 각 키 입력 시:
   - `handleKeyPress()` 실행
   - 입력 검증
   - 통계 업데이트
   - 사운드 재생
5. 마지막 문자 입력 시:
   - `completePractice()` 호출
   - 최종 통계 계산
   - 기록 저장
   - 결과 화면 표시

### 설정 동기화 플로우
1. 사용자가 설정 변경
2. `updateSettings()` 호출
3. Store 상태 업데이트
4. LocalStorage에 저장
5. 관련 시스템에 즉시 반영
   - 사운드: `soundPlayer.setEnabled()`
   - 테마: CSS 클래스 변경

## 성능 최적화

### 1. 메모이제이션
- 불필요한 리렌더링 방지
- React.memo 활용 고려 사항 존재

### 2. 이벤트 최적화
- 키보드 이벤트: 필요한 경우에만 리스너 등록
- useEffect 의존성 배열 최적화

### 3. 코드 스플리팅
- React Router 기반 라우트별 분할
- 동적 import 가능

### 4. 렌더링 최적화
- Virtual DOM 활용
- 불필요한 state 업데이트 방지

## 확장 가능성

### 새 기능 추가 시나리오

#### 1. 새로운 연습 모드 추가
```typescript
// 1. constants/index.ts에 데이터 추가
export const CODE_PRACTICE_TEXTS = [...]

// 2. pages/CodePractice.tsx 생성
// 3. App.tsx에 라우트 추가
// 4. 홈 화면에 카드 추가
```

#### 2. 멀티플레이어 기능
```typescript
// 1. stores/multiplayer_store.ts 생성
// 2. WebSocket 연결 유틸리티
// 3. components/features/MultiplayerRoom.tsx
// 4. 실시간 동기화 로직
```

#### 3. AI 분석 기능
```typescript
// 1. utils/ai_analysis.ts
// 2. 타이핑 패턴 분석
// 3. 개인화된 추천
// 4. 약점 파악 및 연습 제안
```

## 테스트 전략

### 단위 테스트
- 유틸리티 함수 (statistics.ts, storage.ts)
- 커스텀 훅 (React Testing Library)

### 통합 테스트
- Store 동작 검증
- 컴포넌트 상호작용

### E2E 테스트
- 전체 타이핑 플로우
- 사용자 시나리오

## 보안 고려사항

1. **XSS 방지**: React의 자동 이스케이핑
2. **로컬 데이터**: 민감 정보 미포함
3. **타입 안정성**: TypeScript로 런타임 에러 최소화

## 접근성 (a11y)

- 키보드 네비게이션 지원
- ARIA 레이블 적용 가능
- 색상 대비 고려
- 스크린 리더 호환성 개선 여지

## 향후 개선 사항

1. **다국어 지원** (i18n)
2. **다크 모드** 완전 구현
3. **PWA** 변환
4. **애니메이션** 개선
5. **모바일 최적화**
6. **소셜 공유** 기능
7. **리더보드** 시스템

