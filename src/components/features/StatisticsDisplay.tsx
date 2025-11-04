import React from 'react';
import { TypingStatistics } from '@types/index';
import { getTypingGrade } from '@utils/statistics';
import { Badge } from '@components/common/Badge';

interface StatisticsDisplayProps {
  statistics: TypingStatistics;
  show_grade?: boolean;
  className?: string;
}

export const StatisticsDisplay: React.FC<StatisticsDisplayProps> = ({
  statistics,
  show_grade = true,
  className = '',
}) => {
  const { wpm, cpm, accuracy, correct_characters, incorrect_characters } = statistics;
  const grade_info = getTypingGrade(wpm);

  const stat_items = [
    {
      label: 'WPM',
      value: wpm,
      unit: '단어/분',
      color: 'text-blue-400',
      icon: '⚡',
    },
    {
      label: 'CPM',
      value: cpm,
      unit: '글자/분',
      color: 'text-purple-400',
      icon: '✍️',
    },
    {
      label: '정확도',
      value: accuracy,
      unit: '%',
      color: accuracy >= 90 ? 'text-green-400' : accuracy >= 70 ? 'text-yellow-400' : 'text-red-400',
      icon: '🎯',
    },
  ];

  return (
    <div className={`bg-gray-800 rounded-xl shadow-lg p-6 ${className}`}>
      {show_grade && (
        <div className="mb-6 text-center">
          <Badge
            variant="default"
            size="lg"
            className="text-2xl font-bold"
            style={{ backgroundColor: grade_info.color + '20', color: grade_info.color }}
          >
            {grade_info.grade}
          </Badge>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-4">
        {stat_items.map((item) => (
          <div key={item.label} className="text-center">
            <div className="text-3xl mb-1">{item.icon}</div>
            <div className={`text-3xl font-bold ${item.color}`}>{item.value}</div>
            <div className="text-xs text-gray-500 mt-1">{item.unit}</div>
            <div className="text-sm font-medium text-gray-300 mt-1">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-700 pt-4 mt-4">
        <div className="flex justify-between text-sm">
          <div className="text-center flex-1">
            <div className="text-gray-400">정답</div>
            <div className="text-lg font-bold text-green-400">{correct_characters}</div>
          </div>
          <div className="text-center flex-1">
            <div className="text-gray-400">오답</div>
            <div className="text-lg font-bold text-red-400">{incorrect_characters}</div>
          </div>
          <div className="text-center flex-1">
            <div className="text-gray-400">총 입력</div>
            <div className="text-lg font-bold text-gray-300">
              {correct_characters + incorrect_characters}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

