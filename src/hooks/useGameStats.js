import { useState, useEffect } from 'react'

const INITIAL_STATS = {
  totalGames: 0,
  totalScore: 0,
  bestScore: 0,
  totalTime: 0,
  achievements: [],
  stats: [
    { operation: 'Suma', games: 0, bestScore: 0, accuracy: 0, totalScore: 0, totalTime: 0 },
    { operation: 'Resta', games: 0, bestScore: 0, accuracy: 0, totalScore: 0, totalTime: 0 },
    { operation: 'Multiplicación', games: 0, bestScore: 0, accuracy: 0, totalScore: 0, totalTime: 0 },
    { operation: 'División', games: 0, bestScore: 0, accuracy: 0, totalScore: 0, totalTime: 0 }
  ],
  streaks: {
    current: 0,
    best: 0
  },
  lastPlayed: null
}

export const useGameStats = () => {
  const [gameStats, setGameStats] = useState(INITIAL_STATS)

  // Cargar estadísticas al inicializar
  useEffect(() => {
    const savedStats = localStorage.getItem('mathGameStats')
    if (savedStats) {
      try {
        const parsedStats = JSON.parse(savedStats)
        // Asegurar que todas las propiedades existan
        setGameStats({
          ...INITIAL_STATS,
          ...parsedStats,
          stats: parsedStats.stats || INITIAL_STATS.stats,
          streaks: parsedStats.streaks || INITIAL_STATS.streaks,
          achievements: parsedStats.achievements || []
        })
      } catch (error) {
        console.error('Error loading game stats:', error)
        setGameStats(INITIAL_STATS)
      }
    }
  }, [])

  // Guardar estadísticas cuando cambien
  const saveStats = (newStats) => {
    try {
      localStorage.setItem('mathGameStats', JSON.stringify(newStats))
      setGameStats(newStats)
    } catch (error) {
      console.error('Error saving game stats:', error)
    }
  }

  // Actualizar estadísticas después de un juego
  const updateGameStats = (gameResult) => {
    const { operation, score, correctAnswers, totalAnswers, gameTime } = gameResult
    
    const newStats = { ...gameStats }
    
    // Actualizar estadísticas generales
    newStats.totalGames += 1
    newStats.totalScore += score
    newStats.totalTime += gameTime
    newStats.lastPlayed = new Date().toISOString()
    
    if (score > newStats.bestScore) {
      newStats.bestScore = score
    }

    // Actualizar racha
    const accuracy = totalAnswers > 0 ? (correctAnswers / totalAnswers) * 100 : 0
    if (accuracy >= 80) {
      newStats.streaks.current += 1
      if (newStats.streaks.current > newStats.streaks.best) {
        newStats.streaks.best = newStats.streaks.current
      }
    } else {
      newStats.streaks.current = 0
    }

    // Actualizar estadísticas por operación
    const operationNames = {
      'suma': 'Suma',
      'resta': 'Resta',
      'multiplicacion': 'Multiplicación',
      'division': 'División'
    }

    const operationName = operationNames[operation]
    const operationStat = newStats.stats.find(stat => stat.operation === operationName)
    
    if (operationStat) {
      operationStat.games += 1
      operationStat.totalScore += score
      operationStat.totalTime += gameTime
      
      if (score > operationStat.bestScore) {
        operationStat.bestScore = score
      }
      
      operationStat.accuracy = Math.round(accuracy)
    }

    // Verificar logros
    const newAchievements = checkAchievements(newStats, gameResult)
    newStats.achievements = [...new Set([...newStats.achievements, ...newAchievements])]

    saveStats(newStats)
    return newAchievements
  }

  // Verificar logros
  const checkAchievements = (stats, gameResult) => {
    const achievements = []
    const { score, correctAnswers, totalAnswers } = gameResult
    const accuracy = totalAnswers > 0 ? (correctAnswers / totalAnswers) * 100 : 0

    // Logros de puntuación
    if (score >= 100 && !stats.achievements.includes('first_century')) {
      achievements.push('first_century')
    }
    if (score >= 200 && !stats.achievements.includes('double_century')) {
      achievements.push('double_century')
    }
    if (score >= 500 && !stats.achievements.includes('high_scorer')) {
      achievements.push('high_scorer')
    }

    // Logros de precisión
    if (accuracy === 100 && totalAnswers >= 5 && !stats.achievements.includes('perfect_game')) {
      achievements.push('perfect_game')
    }
    if (accuracy >= 90 && totalAnswers >= 10 && !stats.achievements.includes('sharpshooter')) {
      achievements.push('sharpshooter')
    }

    // Logros de juegos jugados
    if (stats.totalGames >= 10 && !stats.achievements.includes('dedicated_player')) {
      achievements.push('dedicated_player')
    }
    if (stats.totalGames >= 50 && !stats.achievements.includes('math_enthusiast')) {
      achievements.push('math_enthusiast')
    }
    if (stats.totalGames >= 100 && !stats.achievements.includes('math_master')) {
      achievements.push('math_master')
    }

    // Logros de racha
    if (stats.streaks.current >= 5 && !stats.achievements.includes('streak_master')) {
      achievements.push('streak_master')
    }
    if (stats.streaks.current >= 10 && !stats.achievements.includes('unstoppable')) {
      achievements.push('unstoppable')
    }

    return achievements
  }

  // Obtener información de logros
  const getAchievementInfo = (achievementId) => {
    const achievementData = {
      'first_century': {
        title: 'Primera Centena',
        description: 'Obtén 100 puntos en un juego',
        icon: '🎯',
        color: 'text-blue-600'
      },
      'double_century': {
        title: 'Doble Centena',
        description: 'Obtén 200 puntos en un juego',
        icon: '🏆',
        color: 'text-purple-600'
      },
      'high_scorer': {
        title: 'Puntuación Alta',
        description: 'Obtén 500 puntos en un juego',
        icon: '⭐',
        color: 'text-yellow-600'
      },
      'perfect_game': {
        title: 'Juego Perfecto',
        description: 'Responde correctamente todas las preguntas',
        icon: '💎',
        color: 'text-green-600'
      },
      'sharpshooter': {
        title: 'Tirador Certero',
        description: 'Obtén 90% de precisión o más',
        icon: '🎪',
        color: 'text-orange-600'
      },
      'dedicated_player': {
        title: 'Jugador Dedicado',
        description: 'Juega 10 partidas',
        icon: '🎮',
        color: 'text-indigo-600'
      },
      'math_enthusiast': {
        title: 'Entusiasta de las Matemáticas',
        description: 'Juega 50 partidas',
        icon: '📚',
        color: 'text-pink-600'
      },
      'math_master': {
        title: 'Maestro de las Matemáticas',
        description: 'Juega 100 partidas',
        icon: '👑',
        color: 'text-red-600'
      },
      'streak_master': {
        title: 'Maestro de Rachas',
        description: 'Consigue una racha de 5 juegos',
        icon: '🔥',
        color: 'text-orange-500'
      },
      'unstoppable': {
        title: 'Imparable',
        description: 'Consigue una racha de 10 juegos',
        icon: '⚡',
        color: 'text-yellow-500'
      }
    }

    return achievementData[achievementId] || {
      title: 'Logro Desconocido',
      description: '',
      icon: '🏅',
      color: 'text-gray-600'
    }
  }

  // Resetear estadísticas
  const resetStats = () => {
    localStorage.removeItem('mathGameStats')
    setGameStats(INITIAL_STATS)
  }

  // Obtener estadísticas resumidas
  const getSummaryStats = () => {
    const averageScore = gameStats.totalGames > 0 ? Math.round(gameStats.totalScore / gameStats.totalGames) : 0
    const averageTime = gameStats.totalGames > 0 ? Math.round(gameStats.totalTime / gameStats.totalGames) : 0
    const totalAccuracy = gameStats.stats.reduce((acc, stat) => acc + stat.accuracy, 0) / 4

    return {
      totalGames: gameStats.totalGames,
      totalScore: gameStats.totalScore,
      bestScore: gameStats.bestScore,
      averageScore,
      averageTime,
      totalAccuracy: Math.round(totalAccuracy),
      currentStreak: gameStats.streaks.current,
      bestStreak: gameStats.streaks.best,
      achievementsCount: gameStats.achievements.length
    }
  }

  return {
    gameStats,
    updateGameStats,
    resetStats,
    getSummaryStats,
    getAchievementInfo
  }
}

