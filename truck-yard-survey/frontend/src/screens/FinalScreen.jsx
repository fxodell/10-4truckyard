import React from 'react';
import GirlCharacter from '../components/GirlCharacter';
import SpeechBubble from '../components/SpeechBubble';

const FinalScreen = () => {
  return (
    <div className="app-container screen-enter">
      <div className="character-section">
        <SpeechBubble text="You are an absolute legend. 🏆" />
        <div className="character-wrapper">
          <GirlCharacter pose="thumbs" />
        </div>
      </div>

      <div className="glass-card text-center">
        <div className="emoji-pop" style={{ fontSize: '64px', marginBottom: '16px' }}>
          🚛✨
        </div>
        <h1 className="title-small">Thank You, Good Buddy!</h1>
        <p className="body-text">
          Your answers go directly into building something that actually serves drivers
          like you on these roads. Every single response matters — and you just made
          this project better.
        </p>

        <div className="glass-card mt-20" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <p className="body-text" style={{ fontWeight: 700 }}>
            Drive safe out there. Keep the shiny side up and the rubber side down. 🛣️
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinalScreen;
