import React from 'react';
import GirlCharacter from '../components/GirlCharacter';
import SpeechBubble from '../components/SpeechBubble';

const BreakScreen = ({ onContinue, onFinish }) => {
  return (
    <div className="app-container screen-enter">
      <div className="character-section">
        <SpeechBubble text="Look at you go — crushing it! 🎉" />
        <div className="character-wrapper">
          <GirlCharacter pose="thumbs" />
        </div>
      </div>

      <div className="glass-card text-center">
        <div className="emoji-pop" style={{ fontSize: '64px', marginBottom: '16px' }}>🙌</div>
        <h1 className="title-medium">You did it, Good Buddy!</h1>
        <p className="body-text">
          Part 1 is done and your answers are already making a difference.
          You are officially the most helpful person on this road today.
        </p>

        <div className="glass-card mt-20" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <p className="body-text" style={{ fontWeight: 700, marginBottom: '8px' }}>
            Got 2 more minutes? 👀
          </p>
          <p className="body-text" style={{ fontSize: '14px', opacity: 0.9 }}>
            Part 2 digs deeper — gravel vs pavement, water access, pricing,
            and where YOU think the lot should go. Real driver intel.
          </p>
        </div>

        <div className="flex-center gap-12 mt-24">
          <button className="btn-accent" onClick={onContinue}>
            I'm in — let's keep going! 🚛
          </button>
          <button className="btn-ghost" onClick={onFinish}>
            I'm done — that's all I got, thanks!
          </button>
        </div>
      </div>
    </div>
  );
};

export default BreakScreen;
