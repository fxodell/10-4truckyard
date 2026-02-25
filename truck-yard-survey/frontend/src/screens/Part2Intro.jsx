import React from 'react';
import GirlCharacter from '../components/GirlCharacter';
import SpeechBubble from '../components/SpeechBubble';

const Part2Intro = ({ onStart }) => {
  return (
    <div className="app-container screen-enter">
      <div className="character-section">
        <SpeechBubble text="I KNEW you would come back! 😄🙌" />
        <div className="character-wrapper">
          <GirlCharacter pose="excited" />
        </div>
      </div>

      <div className="glass-card text-center">
        <h1 className="title-large">Part 2</h1>
        <p className="body-text">
          These questions go deeper — gravel vs pavement, water, pricing,
          and where YOU think the lot needs to be. This is the gold right here.
        </p>

        <div className="pills-row mt-20">
          <span className="pill">5 more questions</span>
          <span className="pill">~2 minutes</span>
        </div>

        <button className="btn-accent mt-24" onClick={onStart}>
          Let's do this! 💪
        </button>
      </div>
    </div>
  );
};

export default Part2Intro;
