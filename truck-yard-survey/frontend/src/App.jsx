import React, { useState, useEffect } from 'react';
import Welcome from './screens/Welcome';
import QuestionScreen from './screens/QuestionScreen';
import BreakScreen from './screens/BreakScreen';
import Part2Intro from './screens/Part2Intro';
import Q10Screen from './screens/Q10Screen';
import FinalScreen from './screens/FinalScreen';
import GirlCharacter from './components/GirlCharacter';
import { questions } from './data/questions';
import { submitSurvey } from './api';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [answers, setAnswers] = useState({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const navigateTo = (screen) => {
    // Start transition
    setIsTransitioning(true);
    setShowOverlay(true);

    // After run animation completes, change screen
    setTimeout(() => {
      setCurrentScreen(screen);
      setShowOverlay(false);
    }, 380);

    // Clean up transition state
    setTimeout(() => {
      setIsTransitioning(false);
    }, 450);
  };

  const handleSubmit = async () => {
    // Submit to API
    await submitSurvey(answers);
    navigateTo('final');
  };

  const getQuestionById = (id) => {
    return questions.find(q => q.id === id);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <Welcome onStart={() => navigateTo('q1')} />;

      case 'q1':
      case 'q2':
      case 'q3':
      case 'q4':
      case 'q5':
      case 'q6':
      case 'q7':
      case 'q8':
      case 'q9':
        const question = getQuestionById(currentScreen);
        return (
          <QuestionScreen
            key={currentScreen}
            question={question}
            onAnswer={handleAnswer}
            onNext={navigateTo}
          />
        );

      case 'break':
        return (
          <BreakScreen
            onContinue={() => navigateTo('part2intro')}
            onFinish={handleSubmit}
          />
        );

      case 'part2intro':
        return <Part2Intro onStart={() => navigateTo('q6')} />;

      case 'q10':
        return (
          <Q10Screen
            onAnswer={handleAnswer}
            onSubmit={handleSubmit}
          />
        );

      case 'final':
        return <FinalScreen />;

      default:
        return <Welcome onStart={() => navigateTo('q1')} />;
    }
  };

  return (
    <>
      {/* Background orbs */}
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Transition overlay */}
      {showOverlay && (
        <div className={`transition-overlay ${!isTransitioning ? 'fade-out' : ''}`}>
          <div className="runner-character">
            <GirlCharacter pose="run" />
          </div>
        </div>
      )}

      {/* Main content */}
      {renderScreen()}
    </>
  );
};

export default App;
