import React from 'react';

const ProgressBar = ({ part, questionNumber, totalQuestions, progress }) => {
  return (
    <div className="progress-container">
      <div className="progress-labels">
        <span className="small-label">Part {part} of 2</span>
        <span className="small-label">Question {questionNumber} of {totalQuestions}</span>
      </div>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
