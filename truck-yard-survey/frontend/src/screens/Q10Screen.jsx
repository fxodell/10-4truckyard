import React, { useState } from 'react';
import GirlCharacter from '../components/GirlCharacter';
import SpeechBubble from '../components/SpeechBubble';
import ProgressBar from '../components/ProgressBar';

const Q10Screen = ({ onAnswer, onSubmit }) => {
  const [text, setText] = useState('');
  const [showResponse, setShowResponse] = useState(false);
  const [pose, setPose] = useState('excited');
  const [bubbleText, setBubbleText] = useState("Last question — and it is the BIG one! 🏆");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (text.length < 3) return;

    setIsSubmitting(true);
    setShowResponse(true);
    setPose('thumbs');
    setBubbleText("You are an absolute legend! 🏆");

    onAnswer('q10', text);

    // Wait 600ms then navigate to final
    setTimeout(() => {
      onSubmit();
    }, 600);
  };

  return (
    <div className="app-container screen-enter">
      <ProgressBar
        part={2}
        questionNumber={10}
        totalQuestions={10}
        progress={95}
      />

      <div className="character-section">
        <SpeechBubble text={bubbleText} animationKey={pose} />
        <div className="character-wrapper">
          <GirlCharacter pose={pose} />
        </div>
      </div>

      <div className="glass-card">
        <div className="question-label">Question 10</div>
        <h2 className="question-text">
          In your honest opinion — WHERE in South Texas do you see the biggest need for secured truck parking?
        </h2>

        <textarea
          className="glass-textarea"
          placeholder="Example: Exit 65 off I-35 near Cotulla, or along US-90 near Hondo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isSubmitting}
        />
        <p className="helper-text">
          This is the most valuable question. Even a town name helps!
        </p>

        {showResponse && (
          <div className="response-card response-enter mt-16">
            <span className="led"></span>
            <span className="response-text">
              That is EXACTLY the kind of intel we need. Thank you! 🗺️💛
            </span>
          </div>
        )}

        <button
          className="btn-accent w-full mt-20"
          onClick={handleSubmit}
          disabled={text.length < 3 || isSubmitting}
          style={{ opacity: text.length < 3 ? 0.6 : 1 }}
        >
          {isSubmitting ? 'Submitting...' : 'Submit My Answers 🚀'}
        </button>
      </div>
    </div>
  );
};

export default Q10Screen;
