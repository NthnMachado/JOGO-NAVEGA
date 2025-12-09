import React, { useState } from 'react';
import './index.css';
import { UserProvider } from './context/UserContext';
import Registration from './screens/Registration';
import MainMenu from './screens/MainMenu';
import ImageSelection from './screens/ImageSelection';
import DifficultySelection from './screens/DifficultySelection';
import Game from './screens/Game';
import Ranking from './screens/Ranking';
import HowToPlay from './screens/HowToPlay';
import About from './screens/About';

import Admin from './screens/Admin';
import Quiz from './screens/Quiz';

function AppContent() {
  const [screen, setScreen] = useState('registration');
  const [selectedPuzzle, setSelectedPuzzle] = useState(null);
  const [difficulty, setDifficulty] = useState(3); // Default 3x3

  const handleNavigate = (nextScreen) => {
    setScreen(nextScreen);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'registration':
        return <Registration onNavigate={handleNavigate} />;
      case 'menu':
        return <MainMenu onNavigate={handleNavigate} />;
      case 'imageSelection':
        return <ImageSelection onNavigate={handleNavigate} onSelectImage={setSelectedPuzzle} />;
      case 'difficulty':
        return <DifficultySelection onNavigate={handleNavigate} onSelectDifficulty={setDifficulty} />;
      case 'game':
        return <Game puzzle={selectedPuzzle} difficulty={difficulty} onNavigate={handleNavigate} />;
      case 'quiz':
        return <Quiz onNavigate={handleNavigate} />;
      case 'ranking':
        return <Ranking onNavigate={handleNavigate} />;
      case 'howToPlay':
        return <HowToPlay onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'admin':
        return <Admin onNavigate={handleNavigate} />;
      default:
        return <MainMenu onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app-container">
      {renderScreen()}
    </div>
  );
}

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;
