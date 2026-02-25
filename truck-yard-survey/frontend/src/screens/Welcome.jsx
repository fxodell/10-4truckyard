import React from 'react';
import GirlCharacter from '../components/GirlCharacter';
import SpeechBubble from '../components/SpeechBubble';

const Welcome = ({ onStart }) => {
  return (
    <div className="app-container screen-enter">
      <div className="character-section">
        <SpeechBubble text="Hey Good Buddy — got 2 minutes? 🚛" />
        <div className="character-wrapper">
          <GirlCharacter pose="point" />
        </div>
      </div>

      <div className="glass-card text-center">
        <h1 className="title-large">Help Us Build Your Truck Yard</h1>
        <p className="body-text">
          We are planning a secured, gated truck parking lot in rural South Texas.
          Your answers help us put it in the RIGHT spot.
        </p>

        <div className="pills-row mt-20">
          <span className="pill">⏱ 90 seconds</span>
          <span className="pill">🔒 Anonymous</span>
          <span className="pill">📍 South Texas</span>
        </div>

        <button className="btn-accent mt-24" onClick={onStart}>
          Let's Go! 🚀
        </button>
      </div>
    </div>
  );
};

export default Welcome;
