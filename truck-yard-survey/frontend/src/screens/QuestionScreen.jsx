import React, { useState, useEffect } from 'react';
import GirlCharacter from '../components/GirlCharacter';
import SpeechBubble from '../components/SpeechBubble';
import ProgressBar from '../components/ProgressBar';
import OptionButton from '../components/OptionButton';
import { getRandomThumbsResponse } from '../data/questions';

const QuestionScreen = ({ question, onAnswer, onNext }) => {
  const [selected, setSelected] = useState(question.type === 'multi' ? [] : null);
  const [showResponse, setShowResponse] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [bubbleText, setBubbleText] = useState(question.bubbleText);
  const [pose, setPose] = useState('walk');
  const [bubbleKey, setBubbleKey] = useState(0);

  useEffect(() => {
    // Reset state when question changes
    setSelected(question.type === 'multi' ? [] : null);
    setShowResponse(false);
    setResponseText('');
    setBubbleText(question.bubbleText);
    setPose('walk');
    setBubbleKey(prev => prev + 1);
  }, [question.id]);

  const handleSelect = (index) => {
    if (question.type === 'multi') {
      // Multi-select logic
      setSelected(prev => {
        const newSelected = prev.includes(index)
          ? prev.filter(i => i !== index)
          : prev.length < question.maxSelect
            ? [...prev, index]
            : prev;

        // Show response when max selections reached
        if (newSelected.length === question.maxSelect && !prev.includes(index)) {
          setShowResponse(true);
          setResponseText(question.response);
          setPose('thumbs');
          setBubbleText(getRandomThumbsResponse());
          setBubbleKey(k => k + 1);
        } else if (newSelected.length < question.maxSelect) {
          setShowResponse(false);
          setPose('walk');
          setBubbleText(question.bubbleText);
          setBubbleKey(k => k + 1);
        }

        return newSelected;
      });
    } else {
      // Single select logic
      setSelected(index);
      const option = question.options[index];
      setResponseText(option.response);
      setShowResponse(true);
      setPose('thumbs');
      setBubbleText(getRandomThumbsResponse());
      setBubbleKey(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (question.type === 'multi') {
      const selectedTexts = selected.map(i => question.options[i].text).join(', ');
      onAnswer(question.id, selectedTexts);
    } else {
      onAnswer(question.id, question.options[selected].text);
    }
    onNext(question.nextScreen);
  };

  const canProceed = question.type === 'multi'
    ? selected.length === question.maxSelect
    : selected !== null;

  return (
    <div className="app-container screen-enter">
      <ProgressBar
        part={question.part}
        questionNumber={question.questionNumber}
        totalQuestions={10}
        progress={question.progress}
      />

      <div className="character-section">
        <SpeechBubble text={bubbleText} animationKey={bubbleKey} />
        <div className="character-wrapper">
          <GirlCharacter pose={pose} />
        </div>
      </div>

      <div className="glass-card">
        <div className="question-label">Question {question.questionNumber}</div>
        <h2 className="question-text">{question.questionText}</h2>

        <div className="options-list">
          {question.options.map((option, index) => (
            <OptionButton
              key={index}
              text={option.text}
              selected={question.type === 'multi' ? selected.includes(index) : selected === index}
              onClick={() => handleSelect(index)}
              isMulti={question.type === 'multi'}
            />
          ))}
        </div>

        {showResponse && (
          <div className="response-card response-enter">
            <span className="led"></span>
            <span className="response-text">{responseText}</span>
          </div>
        )}

        {canProceed && (
          <button className="btn-primary w-full mt-20" onClick={handleNext}>
            {question.id === 'q5' ? 'See My Results ✨' : 'Next →'}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuestionScreen;
