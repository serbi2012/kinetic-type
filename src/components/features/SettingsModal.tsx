import React from 'react';
import { useSettingsStore } from '@stores/settings_store';
import { Button } from '@components/common/Button';

interface SettingsModalProps {
  is_open: boolean;
  on_close: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ is_open, on_close }) => {
  const { settings, toggleSound, practice_count_goal, setPracticeCountGoal } = useSettingsStore();

  if (!is_open) return null;

  const practice_count_options = [1, 5, 10, 20, 50];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-8 animate-fade-in">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">설정</h2>
          <p className="text-gray-400 text-sm">연습 옵션을 조정하세요</p>
        </div>

        <div className="space-y-6">
          {/* 사운드 설정 */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium">타이핑 사운드</div>
              <div className="text-gray-400 text-sm">키 입력 시 소리 재생</div>
            </div>
            <button
              onClick={toggleSound}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.sound_enabled ? 'bg-green-600' : 'bg-gray-600'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.sound_enabled ? 'transform translate-x-6' : ''
                }`}
              />
            </button>
          </div>

          {/* 연습 횟수 설정 */}
          <div>
            <div className="mb-3">
              <div className="text-white font-medium">통계 표시 주기</div>
              <div className="text-gray-400 text-sm">몇 개 완료 후 통계를 표시할지 설정</div>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {practice_count_options.map((count) => (
                <button
                  key={count}
                  onClick={() => setPracticeCountGoal(count)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    practice_count_goal === count
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {count}개
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <Button
            variant="primary"
            onClick={on_close}
            className="bg-green-600 hover:bg-green-700"
          >
            확인
          </Button>
        </div>
      </div>
    </div>
  );
};
