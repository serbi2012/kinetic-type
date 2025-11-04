import React from 'react';

interface ProgressBarProps {
  progress: number; // 0-100
  color?: string;
  height?: string;
  showLabel?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = 'bg-primary-600',
  height = 'h-2',
  showLabel = false,
  className = '',
}) => {
  const clamped_progress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between mb-1 text-sm font-medium text-gray-700">
          <span>진행률</span>
          <span>{clamped_progress}%</span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${height}`}>
        <div
          className={`${color} ${height} rounded-full transition-all duration-300 ease-out`}
          style={{ width: `${clamped_progress}%` }}
        />
      </div>
    </div>
  );
};

