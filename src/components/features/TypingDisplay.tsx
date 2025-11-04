import React, { useRef, useEffect } from 'react';
import { usePracticeStore } from '@stores/practice_store';

interface TypingDisplayProps {
  className?: string;
}

export const TypingDisplay: React.FC<TypingDisplayProps> = ({ className = '' }) => {
  const { session, user_input, updateUserInput } = usePracticeStore();
  const input_ref = useRef<HTMLInputElement>(null);

  // 자동 포커스
  useEffect(() => {
    if (session?.status === 'practicing' && input_ref.current) {
      input_ref.current.focus();
    }
  }, [session?.status]);

  // 포커스 유지
  useEffect(() => {
    const handleClickAnywhere = () => {
      if (session?.status === 'practicing' && input_ref.current) {
        input_ref.current.focus();
      }
    };

    document.addEventListener('click', handleClickAnywhere);
    return () => document.removeEventListener('click', handleClickAnywhere);
  }, [session?.status]);

  if (!session) return null;

  const { practice_text } = session;
  const target_text = practice_text.content;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateUserInput(e.target.value);
  };

  const getCharacterClass = (index: number): string => {
    if (index >= user_input.length) {
      return 'text-gray-500';
    }

    const input_char = user_input[index];
    const target_char = target_text[index];

    if (input_char === target_char) {
      return 'text-white';
    } else {
      return 'text-red-500';
    }
  };

  return (
    <div className={`${className}`}>
      {/* 제시문 */}
      <div className="mb-1">
        <div className="font-mono text-xl leading-relaxed font-bold">
          {target_text.split('').map((char: string, index: number) => (
            <span key={index} className={getCharacterClass(index)}>
              {char}
            </span>
          ))}
        </div>
      </div>

      {/* 입력 라인 */}
      <div>
        <div className="relative">
          <input
            ref={input_ref}
            type="text"
            value={user_input}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-gray-600 focus:border-gray-500 outline-none text-white font-mono text-xl pb-2 transition-colors leading-relaxed"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
            placeholder=""
          />
        </div>
      </div>
    </div>
  );
};

