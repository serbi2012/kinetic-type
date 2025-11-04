import { useEffect, useRef } from 'react';
import { usePracticeStore } from '@stores/practice_store';

interface UseTypingOptions {
  onComplete?: () => void;
}

/**
 * 타이핑 완료 감지 훅
 */
export function useTyping({ onComplete }: UseTypingOptions = {}) {
  const { session } = usePracticeStore();
  const on_complete_ref = useRef(onComplete);

  // onComplete 레퍼런스 업데이트
  useEffect(() => {
    on_complete_ref.current = onComplete;
  }, [onComplete]);

  // 완료 감지
  useEffect(() => {
    if (session?.status === 'completed' && on_complete_ref.current) {
      on_complete_ref.current();
    }
  }, [session?.status]);

  return {
    session,
    is_practicing: session?.status === 'practicing',
    is_completed: session?.status === 'completed',
  };
}

