import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HomePage from './components/HomePage.jsx'
import GameMenu from './components/GameMenu.jsx'
import MathGame from './components/MathGame.jsx'
import TheorySection from './components/TheorySection.jsx'
import ProfileSection from './components/ProfileSection.jsx'
import SettingsSection from './components/SettingsSection.jsx'
import AchievementNotification from './components/AchievementNotification.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import { useGameStats } from './hooks/useGameStats.js'
import { useAudio } from './hooks/useAudio.js'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('loading')
  const [selectedOperation, setSelectedOperation] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [newAchievements, setNewAchievements] = useState([])
  
  const { gameStats, updateGameStats, getAchievementInfo } = useGameStats()
  const { playClickSound } = useAudio()

  // Simular carga inicial
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
      setCurrentView('home')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const handleStartGame = () => {
    playClickSound()
    setCurrentView('menu')
  }

  const handleSelectOperation = (operation) => {
    playClickSound()
    setSelectedOperation(operation)
    
    // Operaciones matemáticas van al juego
    if (['suma', 'resta', 'multiplicacion', 'division'].includes(operation)) {
      setCurrentView('game')
    } else {
      // Otras secciones van a sus respectivos componentes
      setCurrentView(operation)
    }
  }

  const handleGoBack = () => {
    playClickSound()
    if (currentView === 'menu') {
      setCurrentView('home')
    } else if (currentView === 'game') {
      setCurrentView('menu')
    } else {
      setCurrentView('menu')
    }
  }

  const handleGameComplete = (gameResult) => {
    const achievements = updateGameStats(gameResult)
    if (achievements.length > 0) {
      setNewAchievements(achievements)
    }
  }

  const handleAchievementClose = () => {
    setNewAchievements([])
  }

  // Transiciones de página
  const pageVariants = {
    initial: { opacity: 0, x: 100 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -100 }
  }

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5
  }

  const renderCurrentView = () => {
    if (isLoading) {
      return <LoadingScreen />
    }

    const viewComponents = {
      home: <HomePage onStartGame={handleStartGame} gameStats={gameStats} />,
      menu: <GameMenu onSelectOperation={handleSelectOperation} onGoBack={handleGoBack} />,
      game: <MathGame 
        operation={selectedOperation} 
        onGoBack={handleGoBack} 
        onGameComplete={handleGameComplete}
      />,
      teoria: <TheorySection onGoBack={handleGoBack} />,
      perfil: <ProfileSection onGoBack={handleGoBack} gameStats={gameStats} />,
      ajustes: <SettingsSection onGoBack={handleGoBack} />
    }

    return viewComponents[currentView] || viewComponents.home
  }

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
        >
          {renderCurrentView()}
        </motion.div>
      </AnimatePresence>

      {/* Notificaciones de logros */}
      <AnimatePresence>
        {newAchievements.map((achievementId, index) => (
          <AchievementNotification
            key={`${achievementId}-${index}`}
            achievement={getAchievementInfo(achievementId)}
            onClose={handleAchievementClose}
            delay={index * 1000}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

export default App

