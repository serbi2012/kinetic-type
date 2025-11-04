import React, { useEffect, useState } from 'react';
import { SHORT_PRACTICE_TEXTS } from '@constants/index';
import { usePracticeStore } from '@stores/practice_store';
import { useSettingsStore } from '@stores/settings_store';
import { useTyping } from '@hooks/useTyping';
import { TypingDisplay } from '@components/features/TypingDisplay';
import { SettingsPanel } from '@components/features/SettingsPanel';
import { ResultModal } from '@components/features/ResultModal';
import { SettingsModal } from '@components/features/SettingsModal';
import { TypingStatistics } from '@types/index';

export const Home: React.FC = () => {
  const { session, startPractice, resetPractice, user_input } = usePracticeStore();
  const { practice_count_goal } = useSettingsStore();
  const [current_practice_index, setCurrentPracticeIndex] = useState(0);
  const [current_time, setCurrentTime] = useState('');
  const [completed_count, setCompletedCount] = useState(0);
  const [session_statistics, setSessionStatistics] = useState<TypingStatistics[]>([]);
  const [show_result_modal, setShowResultModal] = useState(false);
  const [show_settings_modal, setShowSettingsModal] = useState(false);

  useTyping();

  // 현재 시간 업데이트
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      setCurrentTime(formatted);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // 자동으로 첫 문장 시작
  useEffect(() => {
    if (!session) {
      handleStart();
    }
  }, []);

  // 완료 감지 및 자동 다음 문장
  useEffect(() => {
    if (session?.status === 'completed') {
      // 통계 저장
      const new_statistics = [...session_statistics, session.statistics];
      setSessionStatistics(new_statistics);
      
      const new_completed_count = completed_count + 1;
      setCompletedCount(new_completed_count);

      // 설정된 횟수만큼 완료했는지 확인
      if (new_completed_count >= practice_count_goal) {
        setShowResultModal(true);
        setCompletedCount(0);
        setSessionStatistics([]);
      } else {
        // 다음 문장으로 자동 진행
        setTimeout(() => {
          handleNext();
        }, 500);
      }
    }
  }, [session?.status]);

  const handleStart = () => {
    const practice = SHORT_PRACTICE_TEXTS[current_practice_index];
    if (practice) {
      startPractice(practice);
    }
  };

  const handleNext = () => {
    const next_index = (current_practice_index + 1) % SHORT_PRACTICE_TEXTS.length;
    setCurrentPracticeIndex(next_index);
    resetPractice();
    
    setTimeout(() => {
      const next_practice = SHORT_PRACTICE_TEXTS[next_index];
      if (next_practice) {
        startPractice(next_practice);
      }
    }, 100);
  };

  const handleContinue = () => {
    setShowResultModal(false);
    handleNext();
  };

  const handleCloseResultModal = () => {
    setShowResultModal(false);
  };

  // 실시간 통계 계산
  const getCurrentStats = () => {
    if (!session || !session.start_time) {
      return { wpm: 0, accuracy: 0, elapsed: 0 };
    }

    const elapsed = Math.floor((Date.now() - session.start_time) / 1000);
    const correct = session.character_results.filter(r => r.status === 'correct').length;
    const total = session.character_results.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    
    const minutes = elapsed / 60;
    const wpm = minutes > 0 ? Math.round((correct / 5) / minutes) : 0;

    return { wpm, accuracy, elapsed };
  };

  const current_stats = getCurrentStats();

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      {/* 중앙 메인 박스 */}
      <div className="w-full max-w-6xl bg-gray-800 rounded-lg shadow-2xl overflow-hidden">
        <div className="flex">
          {/* 왼쪽 사이드바 */}
          <div className="w-48 bg-gray-900 border-r border-gray-700 p-4 flex flex-col">
            <div className="mb-8">
              <h1 className="text-lg font-bold mb-1">Kinetic Type</h1>
              <div className="text-xs text-gray-500">⚡ 타자 연습</div>
            </div>

            {/* 연습 진행 상황 */}
            <div className="mb-6 p-3 bg-gray-800 rounded-lg">
              <div className="text-xs text-gray-400 mb-1">진행 상황</div>
              <div className="text-2xl font-bold text-green-500">
                {completed_count} / {practice_count_goal}
              </div>
            </div>

            {/* 옵션들 */}
            <div className="space-y-4 text-sm">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                  <div>
                    <div className="text-white">Korean</div>
                    <div className="text-gray-500 text-xs">한국어</div>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                  <div>
                    <div className="text-white">Sentence</div>
                    <div className="text-gray-500 text-xs">단문</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto">
              <button className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white">
                ?
              </button>
            </div>
          </div>

          {/* 메인 콘텐츠 */}
          <div className="flex-1 flex flex-col">
            {/* 상단 통계 바 */}
            <div className="bg-gray-900 border-b border-gray-700 px-6 py-3 flex justify-between items-center">
              <div className="flex gap-8 text-xs">
                <div>
                  <span className="text-gray-500">Sentence</span>
                  <span className="ml-2 text-white font-medium">
                    {current_practice_index + 1} / {SHORT_PRACTICE_TEXTS.length}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Speed</span>
                  <span className="ml-2 text-white font-medium">{current_stats.wpm}</span>
                </div>
                <div>
                  <span className="text-gray-500">Accuracy</span>
                  <span className="ml-2 text-white font-medium">{current_stats.accuracy}</span>
                </div>
                <div>
                  <span className="text-gray-500">Count</span>
                  <span className="ml-2 text-white font-medium">
                    {session ? user_input.length : 0} / {session ? session.practice_text.content.length : 0}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-xs text-gray-500">{current_time}</div>
                <SettingsPanel on_settings_click={() => setShowSettingsModal(true)} />
              </div>
            </div>

            {/* 타이핑 영역 */}
            <div className="flex-1 flex flex-col justify-center p-12">
              {session && <TypingDisplay className="mb-8" />}

              {/* NEXT 안내 */}
              <div className="text-center text-gray-500 text-sm">
                <span className="font-bold">NEXT</span> {SHORT_PRACTICE_TEXTS[(current_practice_index + 1) % SHORT_PRACTICE_TEXTS.length]?.title}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 결과 모달 */}
      <ResultModal
        statistics={session_statistics}
        is_open={show_result_modal}
        on_close={handleCloseResultModal}
        on_continue={handleContinue}
      />

      {/* 설정 모달 */}
      <SettingsModal
        is_open={show_settings_modal}
        on_close={() => setShowSettingsModal(false)}
      />
    </div>
  );
};

