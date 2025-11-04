import React from 'react';
import { TypingStatistics } from '@types/index';
import { StatisticsDisplay } from './StatisticsDisplay';
import { Button } from '@components/common/Button';

interface ResultModalProps {
  statistics: TypingStatistics[];
  is_open: boolean;
  on_close: () => void;
  on_continue: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  statistics,
  is_open,
  on_close,
  on_continue,
}) => {
  if (!is_open) return null;

  // 평균 통계 계산
  const average_stats = {
    wpm: Math.round(statistics.reduce((sum, s) => sum + s.wpm, 0) / statistics.length),
    cpm: Math.round(statistics.reduce((sum, s) => sum + s.cpm, 0) / statistics.length),
    accuracy: Math.round(statistics.reduce((sum, s) => sum + s.accuracy, 0) / statistics.length * 10) / 10,
    total_characters: statistics.reduce((sum, s) => sum + s.total_characters, 0),
    correct_characters: statistics.reduce((sum, s) => sum + s.correct_characters, 0),
    incorrect_characters: statistics.reduce((sum, s) => sum + s.incorrect_characters, 0),
    elapsed_time: statistics.reduce((sum, s) => sum + s.elapsed_time, 0),
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full p-8 animate-fade-in">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-white mb-2">
            {statistics.length}개 연습 완료!
          </h2>
          <p className="text-gray-400">수고하셨습니다. 평균 결과를 확인하세요.</p>
        </div>

        <StatisticsDisplay
          statistics={average_stats}
          className="mb-6 bg-gray-900"
        />

        <div className="flex gap-4 justify-center">
          <Button 
            variant="outline" 
            onClick={on_close} 
            size="lg"
            className="bg-gray-900 border-gray-700 hover:bg-gray-700 text-gray-300"
          >
            닫기
          </Button>
          <Button 
            variant="primary" 
            onClick={on_continue} 
            size="lg"
            className="bg-green-600 hover:bg-green-700"
          >
            계속 연습하기
          </Button>
        </div>
      </div>
    </div>
  );
};

