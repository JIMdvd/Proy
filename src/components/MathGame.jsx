import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, RotateCcw, Home, Clock, Volume2, VolumeX, Pause, Play, Target, Zap } from 'lucide-react'
import { useAudio } from '../hooks/useAudio.js'

const MathGame = ({ operation, onGoBack, onGameComplete }) => {
  const [currentProblem, setCurrentProblem] = useState(null)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [gameState, setGameState] = useState('playing') // 'playing', 'paused', 'finished'
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [feedback, setFeedback] = useState('')
  const [problemsAnswered, setProblemsAnswered] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [gameStartTime, setGameStartTime] = useState(Date.now())
  const [showHint, setShowHint] = useState(false)
  const [gameSettings, setGameSettings] = useState({
    difficulty: 'medium',
    gameTime: 60,
    hintsEnabled: true,
    soundEnabled: true
  })

  const { playSuccessSound, playErrorSound, toggleBackgroundMusic, isBackgroundMusicPlaying, playClickSound } = useAudio()

  // Cargar configuraciones del juego
  useEffect(() => {
    const savedSettings = localStorage.getItem('mathGameSettings')
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings)
        setGameSettings({
          difficulty: settings.difficulty || 'medium',
          gameTime: settings.gameTime || 60,
          hintsEnabled: settings.hintsEnabled !== false,
          soundEnabled: settings.soundEnabled !== false
        })
        setTimeLeft(settings.gameTime || 60)
      } catch (error) {
        console.error('Error loading game settings:', error)
      }
    }
    setGameStartTime(Date.now())
  }, [])

  // Generar problema matemático basado en la operación y dificultad
  const generateProblem = useCallback(() => {
    let num1, num2, correctAnswer, wrongAnswers, hint = ''
    let maxNum = gameSettings.difficulty === 'easy' ? 10 : gameSettings.difficulty === 'medium' ? 50 : 100
    
    switch (operation) {
      case 'suma':
        num1 = Math.floor(Math.random() * maxNum) + 1
        num2 = Math.floor(Math.random() * maxNum) + 1
        correctAnswer = num1 + num2
        hint = `Piensa: ${num1} + ${num2}. Puedes contar hacia adelante desde ${Math.max(num1, num2)}.`
        wrongAnswers = [
          correctAnswer + Math.floor(Math.random() * 10) + 1,
          correctAnswer - Math.floor(Math.random() * 10) - 1,
          correctAnswer + Math.floor(Math.random() * 20) + 5
        ]
        break
      case 'resta':
        num1 = Math.floor(Math.random() * maxNum) + (maxNum / 2)
        num2 = Math.floor(Math.random() * (num1 - 1)) + 1
        correctAnswer = num1 - num2
        hint = `Piensa: ${num1} - ${num2}. Puedes contar hacia atrás desde ${num1}.`
        wrongAnswers = [
          correctAnswer + Math.floor(Math.random() * 10) + 1,
          correctAnswer - Math.floor(Math.random() * 10) - 1,
          correctAnswer + Math.floor(Math.random() * 15) + 3
        ]
        break
      case 'multiplicacion':
        const multMax = gameSettings.difficulty === 'easy' ? 5 : gameSettings.difficulty === 'medium' ? 10 : 12
        num1 = Math.floor(Math.random() * multMax) + 1
        num2 = Math.floor(Math.random() * multMax) + 1
        correctAnswer = num1 * num2
        hint = `Piensa: ${num1} × ${num2}. Puedes sumar ${num1} veces ${num2}.`
        wrongAnswers = [
          correctAnswer + Math.floor(Math.random() * 20) + 1,
          correctAnswer - Math.floor(Math.random() * 15) - 1,
          correctAnswer + Math.floor(Math.random() * 30) + 5
        ]
        break
      case 'division':
        const divMax = gameSettings.difficulty === 'easy' ? 5 : gameSettings.difficulty === 'medium' ? 9 : 12
        num2 = Math.floor(Math.random() * divMax) + 2
        correctAnswer = Math.floor(Math.random() * 10) + 1
        num1 = num2 * correctAnswer
        hint = `Piensa: ${num1} ÷ ${num2}. ¿Cuántas veces cabe ${num2} en ${num1}?`
        wrongAnswers = [
          correctAnswer + Math.floor(Math.random() * 5) + 1,
          correctAnswer - Math.floor(Math.random() * 3) - 1,
          correctAnswer + Math.floor(Math.random() * 8) + 2
        ]
        break
      default:
        num1 = 1
        num2 = 1
        correctAnswer = 2
        hint = 'Suma los números.'
        wrongAnswers = [3, 4, 5]
    }

    // Filtrar respuestas negativas para evitar confusión
    wrongAnswers = wrongAnswers.filter(answer => answer > 0 && answer !== correctAnswer)
    
    // Asegurar que tenemos 3 respuestas incorrectas únicas
    while (wrongAnswers.length < 3) {
      const newWrong = correctAnswer + Math.floor(Math.random() * 20) + 1
      if (!wrongAnswers.includes(newWrong) && newWrong !== correctAnswer) {
        wrongAnswers.push(newWrong)
      }
    }

    // Mezclar respuestas
    const allAnswers = [correctAnswer, ...wrongAnswers.slice(0, 3)]
    const shuffledAnswers = allAnswers.sort(() => Math.random() - 0.5)

    return {
      num1,
      num2,
      correctAnswer,
      answers: shuffledAnswers,
      operation,
      hint
    }
  }, [operation, gameSettings])

  // Inicializar juego
  useEffect(() => {
    if (gameState === 'playing') {
      setCurrentProblem(generateProblem())
    }
  }, [operation, gameSettings, generateProblem, gameState])

  // Timer del juego
  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('finished')
      handleGameEnd()
    }
  }, [timeLeft, gameState])

  // Manejar fin del juego
  const handleGameEnd = () => {
    const gameTime = Math.round((Date.now() - gameStartTime) / 1000)
    const gameResult = {
      operation,
      score,
      correctAnswers,
      totalAnswers: problemsAnswered,
      gameTime,
      maxStreak,
      accuracy: problemsAnswered > 0 ? Math.round((correctAnswers / problemsAnswered) * 100) : 0
    }
    
    if (onGameComplete) {
      onGameComplete(gameResult)
    }
  }

  const getOperationSymbol = (op) => {
    switch (op) {
      case 'suma': return '+'
      case 'resta': return '-'
      case 'multiplicacion': return '×'
      case 'division': return '÷'
      default: return '+'
    }
  }

  const getOperationName = (op) => {
    switch (op) {
      case 'suma': return 'Suma'
      case 'resta': return 'Resta'
      case 'multiplicacion': return 'Multiplicación'
      case 'division': return 'División'
      default: return 'Matemáticas'
    }
  }

  const handleAnswerClick = (answer) => {
    if (gameState !== 'playing' || selectedAnswer !== null) return

    playClickSound()
    setSelectedAnswer(answer)
    setProblemsAnswered(prev => prev + 1)
    setShowHint(false)
    
    if (answer === currentProblem.correctAnswer) {
      const points = 10 + (streak * 2) // Bonus por racha
      setScore(prev => prev + points)
      setCorrectAnswers(prev => prev + 1)
      setStreak(prev => {
        const newStreak = prev + 1
        setMaxStreak(current => Math.max(current, newStreak))
        return newStreak
      })
      setFeedback(`¡Correcto! +${points} puntos 🎉`)
      playSuccessSound()
      
      // Crear efecto de partículas
      createSuccessParticles()
    } else {
      setStreak(0)
      setFeedback(`Incorrecto. La respuesta era ${currentProblem.correctAnswer}`)
      playErrorSound()
    }

    // Generar nuevo problema después de un breve delay
    setTimeout(() => {
      if (gameState === 'playing') {
        setCurrentProblem(generateProblem())
        setSelectedAnswer(null)
        setFeedback('')
      }
    }, 1500)
  }

  const createSuccessParticles = () => {
    // Crear partículas de éxito
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        const particle = document.createElement('div')
        particle.className = 'success-particle'
        particle.style.left = `${Math.random() * 100}%`
        particle.style.top = `${Math.random() * 100}%`
        document.body.appendChild(particle)
        
        setTimeout(() => {
          document.body.removeChild(particle)
        }, 600)
      }, i * 100)
    }
  }

  const togglePause = () => {
    if (gameState === 'playing') {
      setGameState('paused')
    } else if (gameState === 'paused') {
      setGameState('playing')
    }
  }

  const showHintHandler = () => {
    if (gameSettings.hintsEnabled && !showHint) {
      setShowHint(true)
      // Reducir puntos por usar pista
      setScore(prev => Math.max(0, prev - 5))
    }
  }

  const restartGame = () => {
    setScore(0)
    setTimeLeft(gameSettings.gameTime)
    setGameState('playing')
    setSelectedAnswer(null)
    setFeedback('')
    setProblemsAnswered(0)
    setCorrectAnswers(0)
    setStreak(0)
    setMaxStreak(0)
    setShowHint(false)
    setGameStartTime(Date.now())
    setCurrentProblem(generateProblem())
  }

  // Pantalla de pausa
  if (gameState === 'paused') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl text-center max-w-md w-full"
        >
          <Pause className="w-20 h-20 text-gray-600 mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Juego Pausado</h2>
          <p className="text-lg text-gray-600 mb-6">El tiempo se ha detenido</p>
          
          <div className="flex gap-4 justify-center">
            <Button
              onClick={togglePause}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
            >
              <Play size={20} />
              Continuar
            </Button>
            <Button
              onClick={onGoBack}
              variant="outline"
              className="px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
            >
              <Home size={20} />
              Salir
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  // Pantalla de fin de juego
  if (gameState === 'finished') {
    const accuracy = problemsAnswered > 0 ? Math.round((correctAnswers / problemsAnswered) * 100) : 0
    const gameTime = Math.round((Date.now() - gameStartTime) / 1000)
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-200 via-blue-200 to-green-200 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl text-center max-w-md w-full"
        >
          <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-gray-800 mb-4">¡Tiempo Terminado!</h2>
          
          <div className="space-y-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-2xl text-gray-700">
                Puntuación Final: <span className="font-bold text-blue-600">{score}</span>
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-xl p-3">
                <p className="text-sm text-gray-600">Problemas</p>
                <p className="text-xl font-bold text-green-600">{problemsAnswered}</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-3">
                <p className="text-sm text-gray-600">Precisión</p>
                <p className="text-xl font-bold text-purple-600">{accuracy}%</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-orange-50 rounded-xl p-3">
                <p className="text-sm text-gray-600">Mejor Racha</p>
                <p className="text-xl font-bold text-orange-600">{maxStreak}</p>
              </div>
              <div className="bg-pink-50 rounded-xl p-3">
                <p className="text-sm text-gray-600">Tiempo</p>
                <p className="text-xl font-bold text-pink-600">{gameTime}s</p>
              </div>
            </div>

            <div className="bg-indigo-50 rounded-xl p-3">
              <p className="text-sm text-gray-600">Operación Practicada</p>
              <p className="text-lg font-bold text-indigo-600">{getOperationName(operation)}</p>
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <Button
              onClick={restartGame}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
            >
              <RotateCcw size={20} />
              Jugar de Nuevo
            </Button>
            <Button
              onClick={onGoBack}
              variant="outline"
              className="px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
            >
              <Home size={20} />
              Menú Principal
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  if (!currentProblem) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="bg-decoration absolute top-16 left-16 w-20 h-20 bg-yellow-300 opacity-30"></div>
        <div className="bg-decoration absolute top-32 right-24 w-16 h-16 bg-pink-300 opacity-40"></div>
        <div className="bg-decoration absolute bottom-24 left-32 w-24 h-24 bg-blue-300 opacity-25"></div>
        <div className="bg-decoration absolute bottom-16 right-16 w-18 h-18 bg-green-300 opacity-35"></div>
      </div>

      {/* Header con información del juego */}
      <div className="relative z-10 p-6">
        <div className="flex justify-between items-center">
          <Button
            onClick={onGoBack}
            variant="outline"
            className="bg-white/80 hover:bg-white border-2 border-gray-300"
          >
            ← Volver
          </Button>
          
          <div className="flex items-center gap-4">
            <Button
              onClick={togglePause}
              variant="outline"
              className="bg-white/80 hover:bg-white border-2 border-gray-300 p-2"
            >
              <Pause size={20} />
            </Button>
            
            <Button
              onClick={toggleBackgroundMusic}
              variant="outline"
              className="bg-white/80 hover:bg-white border-2 border-gray-300 p-2"
            >
              {isBackgroundMusicPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </Button>
            
            <div className="bg-white/90 rounded-xl px-4 py-2 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="font-bold text-lg">{timeLeft}s</span>
            </div>
            
            <div className="bg-white/90 rounded-xl px-4 py-2">
              <span className="font-bold text-lg text-green-600">Puntos: {score}</span>
            </div>
            
            {streak > 0 && (
              <div className="bg-white/90 rounded-xl px-4 py-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-orange-500" />
                <span className="font-bold text-lg text-orange-600">×{streak}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Área del problema */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 mt-8">
        <motion.div
          key={`${currentProblem.num1}-${currentProblem.num2}-${currentProblem.operation}`}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl mb-8 max-w-lg w-full text-center"
        >
          <h2 className="text-2xl font-bold text-gray-700 mb-6 capitalize">
            Juego de {getOperationName(operation)}
          </h2>
          
          <div className="text-6xl font-bold text-gray-800 mb-8">
            {currentProblem.num1} {getOperationSymbol(currentProblem.operation)} {currentProblem.num2} = ?
          </div>

          {feedback && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`text-xl font-semibold mb-4 p-3 rounded-xl ${
                feedback.includes('Correcto') 
                  ? 'text-green-600 bg-green-50' 
                  : 'text-red-600 bg-red-50'
              }`}
            >
              {feedback}
            </motion.div>
          )}

          {showHint && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-blue-600 bg-blue-50 p-3 rounded-xl mb-4"
            >
              💡 Pista: {currentProblem.hint}
            </motion.div>
          )}

          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>Problema {problemsAnswered + 1}</span>
            <span>Precisión: {problemsAnswered > 0 ? Math.round((correctAnswers / problemsAnswered) * 100) : 0}%</span>
            {gameSettings.hintsEnabled && !showHint && (
              <Button
                onClick={showHintHandler}
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-700"
              >
                <Target size={16} className="mr-1" />
                Pista (-5 pts)
              </Button>
            )}
          </div>
        </motion.div>

        {/* Opciones de respuesta */}
        <div className="grid grid-cols-2 gap-4 max-w-lg w-full">
          {currentProblem.answers.map((answer, index) => (
            <motion.div
              key={`${answer}-${index}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Button
                onClick={() => handleAnswerClick(answer)}
                disabled={selectedAnswer !== null}
                className={`answer-button w-full h-20 text-3xl font-bold rounded-2xl transition-all duration-300 ${
                  selectedAnswer === answer
                    ? answer === currentProblem.correctAnswer
                      ? 'bg-green-500 hover:bg-green-500 text-white shadow-lg scale-105'
                      : 'bg-red-500 hover:bg-red-500 text-white shadow-lg'
                    : selectedAnswer !== null && answer === currentProblem.correctAnswer
                    ? 'bg-green-400 text-white'
                    : 'bg-white/90 hover:bg-white hover:scale-105 text-gray-800 border-2 border-gray-300 hover:border-blue-400 shadow-lg'
                }`}
              >
                {answer}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MathGame

