import React, { useState, useEffect } from 'react';

const SpeechBubble = ({ text, animationKey }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(false);
    // Force re-render to restart animation
    const timer = setTimeout(() => setAnimate(true), 10);
    return () => clearTimeout(timer);
  }, [text, animationKey]);

  return (
    <div className={`speech-bubble ${animate ? 'bubble-enter' : ''}`}>
      {text}
    </div>
  );
};

export default SpeechBubble;
