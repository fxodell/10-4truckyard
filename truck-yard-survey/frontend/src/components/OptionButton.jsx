import React from 'react';

const OptionButton = ({ text, selected, onClick, isMulti = false }) => {
  return (
    <button
      className={`option-btn ${selected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <span className="option-dot">
        {selected ? '✓' : ''}
      </span>
      <span className="option-text">{text}</span>
    </button>
  );
};

export default OptionButton;
