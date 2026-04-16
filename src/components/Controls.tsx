import React from 'react';
import './Controls.css';

interface ControlsProps {
  isRunning: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  progress: number;
  currentTime: number;
  totalDuration: number;
}

const Controls: React.FC<ControlsProps> = ({
  isRunning,
  onPlayPause,
  onReset,
  speed,
  onSpeedChange,
  progress,
  currentTime,
  totalDuration,
}) => {
  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const millis = Math.floor((ms % 1000) / 100);
    return `${seconds}.${millis}s`;
  };

  return (
    <div className="controls">
      <div className="controls-group">
        <button className="control-btn play-btn" onClick={onPlayPause} title="Play/Pause">
          {isRunning ? '⏸ Pause' : '▶ Play'}
        </button>
        <button className="control-btn reset-btn" onClick={onReset} title="Reset">
          ⟲ Reset
        </button>
      </div>

      <div className="controls-group">
        <label>Speed:</label>
        <select value={speed} onChange={(e) => onSpeedChange(parseFloat(e.target.value))}>
          <option value={0.5}>0.5x</option>
          <option value={1}>1x</option>
          <option value={1.5}>1.5x</option>
          <option value={2}>2x</option>
        </select>
      </div>

      <div className="progress-container">
        <div className="progress-info">
          <span>{formatTime(currentTime)}</span>
          <span>/</span>
          <span>{formatTime(totalDuration)}</span>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="stats-info">
        <span>Progress: {Math.round(progress)}%</span>
      </div>
    </div>
  );
};

export default Controls;
