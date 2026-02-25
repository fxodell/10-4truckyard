import React from 'react';

const GirlCharacter = ({ pose = 'walk' }) => {
  const renderRightArm = () => {
    if (pose === 'thumbs') {
      // Thumbs up arm
      return (
        <g className="thumb-arm">
          {/* Arm base going up */}
          <rect x="50" y="36" width="5" height="18" rx="2.5" fill="white" />
          {/* Fist base horizontal */}
          <rect x="48" y="36" width="14" height="5" rx="2.5" fill="white" />
          {/* Thumb pointing up */}
          <rect x="55" y="26" width="7" height="14" rx="3.5" fill="white" />
        </g>
      );
    }

    if (pose === 'point') {
      // Pointing arm
      return (
        <g className="arm-r">
          <path
            d="M50 44 L70 38 L72 34"
            stroke="white"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="73" cy="33" r="4" fill="white" />
        </g>
      );
    }

    // Normal right arm
    return (
      <rect className="arm-r" x="50" y="40" width="14" height="5" rx="2.5" fill="white" />
    );
  };

  const renderLeftLeg = () => {
    if (pose === 'thumbs') {
      // Kick-back leg for thumbs pose
      return (
        <g className="kick-leg">
          {/* Left leg */}
          <rect x="33" y="60" width="7" height="22" rx="3.5" fill="white" />
          {/* Left shoe with bow */}
          <ellipse cx="36" cy="82" rx="6" ry="4" fill="white" />
          {/* Bow detail */}
          <path d="M31 79 Q36 76 41 79" stroke="white" strokeWidth="1.5" fill="none" />
          {/* Bow knots */}
          <circle cx="33" cy="77" r="3" fill="white" />
          <circle cx="39" cy="77" r="3" fill="white" />
        </g>
      );
    }

    // Normal left leg
    return (
      <g className="leg-l">
        {/* Left leg */}
        <rect x="33" y="60" width="7" height="22" rx="3.5" fill="white" />
        {/* Left shoe with bow */}
        <ellipse cx="36" cy="82" rx="6" ry="4" fill="white" />
        {/* Bow detail */}
        <path d="M31 79 Q36 76 41 79" stroke="white" strokeWidth="1.5" fill="none" />
        {/* Bow knots */}
        <circle cx="33" cy="77" r="3" fill="white" />
        <circle cx="39" cy="77" r="3" fill="white" />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 84 120"
      width="90"
      height="120"
      overflow="visible"
      className={`pose-${pose}`}
    >
      <g className="body-g">
        {/* Head */}
        <circle cx="42" cy="22" r="14" fill="white" />

        {/* Side Ponytail (RIGHT side of head) */}
        <path
          d="M52 16 Q68 10 66 22 Q64 28 56 24 Z"
          fill="white"
        />
        {/* Ponytail tip */}
        <circle cx="66" cy="16" r="4" fill="white" />

        {/* Body */}
        <rect x="34" y="36" width="16" height="26" rx="8" fill="white" />

        {/* Left arm */}
        <rect className="arm-l" x="20" y="40" width="14" height="5" rx="2.5" fill="white" />

        {/* Right arm (conditional) */}
        {renderRightArm()}

        {/* Left leg with bow shoe (conditional) */}
        {renderLeftLeg()}

        {/* Right leg */}
        <g className="leg-r">
          {/* Right leg */}
          <rect x="44" y="60" width="7" height="22" rx="3.5" fill="white" />
          {/* Right shoe (plain) */}
          <ellipse cx="47" cy="82" rx="6" ry="4" fill="white" />
        </g>
      </g>
    </svg>
  );
};

export default GirlCharacter;
