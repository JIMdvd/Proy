import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { motion } from 'framer-motion'
import { User, Target, Clock, Star, ArrowLeft, TrendingUp, Award, Trophy, Zap, Calendar, BarChart3 } from 'lucide-react'
import { useGameStats } from '../hooks/useGameStats.js'

const ProfileSection = ({ onGoBack }) => {
  const { gameStats, resetStats, getSummaryStats, getAchievementInfo } = useGameStats()
  const [selectedTab, setSelectedTab] = useState('overview')
  
  const summaryStats = getSummaryStats()

  // Función para formatear el tiempo
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    return `${minutes}m`
  }

  // Función para obtener el nivel basado en puntos totales
  const getPlayerLevel = (totalScore) => {
    if (totalScore < 100) return { level: 1, name: 'Principiante', color: 'text-gray-600', progress: totalScore }
    if (totalScore < 500) return { level: 2, name: 'Aprendiz', color: 'text-blue-600', progress: totalScore - 100 }
    if (totalScore < 1000) return { level: 3, name: 'Estudiante', color: 'text-green-600', progress: totalScore - 500 }
    if (totalScore < 2000) return { level: 4, name: 'Experto', color: 'text-purple-600', progress: totalScore - 1000 }
    return { level: 5, name: 'Maestro', color: 'text-yellow-600', progress: totalScore - 2000 }
  }

  const playerLevel = getPlayerLevel(summaryStats.totalScore)

  const tabs = [
    { id: 'overview', name: 'Resumen', icon: BarChart3 },
    { id: 'stats', name: 'Estadísticas', icon: Target },
    { id: 'achievements', name: 'Logros', icon: Trophy }
  ]

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Información del jugador */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg">
              <User size={48} className="text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Estudiante</h2>
              <p className="text-xl text-gray-600">3º Grado</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`text-lg font-semibold ${playerLevel.color}`}>
                  Nivel {playerLevel.level} - {playerLevel.name}
                </span>
              </div>
            </div>
          </div>
          <Button
            onClick={resetStats}
            variant="outline"
            className="bg-red-50 hover:bg-red-100 border-red-200 text-red-600"
          >
            Resetear Estadísticas
          </Button>
        </div>

        {/* Barra de progreso de nivel */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progreso al siguiente nivel</span>
            <span>{playerLevel.progress}/500 puntos</span>
          </div>
          <div className="progress-bar h-3">
            <div 
              className="progress-fill h-full"
              style={{ width: `${Math.min((playerLevel.progress / 500) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Estadísticas principales */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-xl hover-lift">
            <div className="text-3xl font-bold text-blue-600 mb-1">{summaryStats.totalGames}</div>
            <div className="text-gray-600 text-sm">Juegos Jugados</div>
            <Clock className="w-5 h-5 text-blue-400 mx-auto mt-2" />
          </div>
          <div className="text-center p-4 bg-green-50 rounded-xl hover-lift">
            <div className="text-3xl font-bold text-green-600 mb-1">{summaryStats.totalScore}</div>
            <div className="text-gray-600 text-sm">Puntos Totales</div>
            <Star className="w-5 h-5 text-green-400 mx-auto mt-2" />
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-xl hover-lift">
            <div className="text-3xl font-bold text-orange-600 mb-1">{summaryStats.bestScore}</div>
            <div className="text-gray-600 text-sm">Mejor Puntuación</div>
            <Award className="w-5 h-5 text-orange-400 mx-auto mt-2" />
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-xl hover-lift">
            <div className="text-3xl font-bold text-purple-600 mb-1">{summaryStats.averageScore}</div>
            <div className="text-gray-600 text-sm">Promedio</div>
            <TrendingUp className="w-5 h-5 text-purple-400 mx-auto mt-2" />
          </div>
        </div>
      </motion.div>

      {/* Estadísticas adicionales */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover-lift">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-8 h-8 text-yellow-500" />
            <h3 className="text-lg font-bold text-gray-800">Rachas</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Actual:</span>
              <span className="font-bold text-yellow-600">{summaryStats.currentStreak}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Mejor:</span>
              <span className="font-bold text-orange-600">{summaryStats.bestStreak}</span>
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover-lift">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-8 h-8 text-blue-500" />
            <h3 className="text-lg font-bold text-gray-800">Precisión</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{summaryStats.totalAccuracy}%</div>
            <div className="text-sm text-gray-600">Promedio General</div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover-lift">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-8 h-8 text-purple-500" />
            <h3 className="text-lg font-bold text-gray-800">Logros</h3>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">{summaryStats.achievementsCount}</div>
            <div className="text-sm text-gray-600">Desbloqueados</div>
          </div>
        </div>
      </motion.div>
    </div>
  )

  const renderStats = () => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <Target className="text-blue-500" size={32} />
        Estadísticas por Operación
      </h3>
      
      {gameStats.totalGames === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-12 h-12 text-gray-400" />
          </div>
          <h4 className="text-xl font-semibold text-gray-600 mb-2">¡Aún no has jugado!</h4>
          <p className="text-gray-500">Comienza a jugar para ver tus estadísticas aquí.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gameStats.stats.map((stat, index) => {
            const colors = [
              { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600', bar: 'bg-green-500' },
              { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600', bar: 'bg-blue-500' },
              { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-600', bar: 'bg-purple-500' },
              { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-600', bar: 'bg-red-500' }
            ]
            const color = colors[index]
            
            return (
              <motion.div 
                key={index} 
                className={`p-6 ${color.bg} border-2 ${color.border} rounded-xl hover:shadow-lg transition-all duration-300 hover-lift`}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h4 className={`font-bold text-lg ${color.text}`}>{stat.operation}</h4>
                  <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded-full">
                    {stat.games} juegos
                  </span>
                </div>
                
                {stat.games > 0 ? (
                  <>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${color.text}`}>{stat.bestScore}</div>
                        <div className="text-xs text-gray-600">Mejor Puntuación</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${color.text}`}>{stat.accuracy}%</div>
                        <div className="text-xs text-gray-600">Precisión</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>Progreso</span>
                        <span>{stat.accuracy}%</span>
                      </div>
                      <div className="w-full bg-white rounded-full h-3 shadow-inner">
                        <motion.div
                          className={`${color.bar} h-3 rounded-full transition-all duration-1000 ease-out`}
                          initial={{ width: 0 }}
                          animate={{ width: `${stat.accuracy}%` }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                        ></motion.div>
                      </div>
                    </div>

                    {stat.totalTime > 0 && (
                      <div className="mt-4 text-center">
                        <div className="text-sm text-gray-600">Tiempo total</div>
                        <div className={`text-lg font-bold ${color.text}`}>
                          {formatTime(stat.totalTime)}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-4">
                    <div className="text-gray-400 text-sm">Sin datos aún</div>
                    <div className="text-gray-300 text-xs">¡Juega para ver estadísticas!</div>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      )}
    </motion.div>
  )

  const renderAchievements = () => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <Trophy className="text-yellow-500" size={32} />
        Logros Desbloqueados
      </h3>

      {gameStats.achievements.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-12 h-12 text-gray-400" />
          </div>
          <h4 className="text-xl font-semibold text-gray-600 mb-2">¡Sin logros aún!</h4>
          <p className="text-gray-500">Juega más para desbloquear logros increíbles.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {gameStats.achievements.map((achievementId, index) => {
            const achievement = getAchievementInfo(achievementId)
            return (
              <motion.div
                key={achievementId}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl p-4 hover-lift"
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <h4 className={`font-bold text-lg ${achievement.color} mb-1`}>
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Logros disponibles */}
      <div className="mt-8">
        <h4 className="text-lg font-bold text-gray-700 mb-4">Próximos Logros</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {['first_century', 'perfect_game', 'dedicated_player', 'streak_master'].map((achievementId) => {
            if (gameStats.achievements.includes(achievementId)) return null
            
            const achievement = getAchievementInfo(achievementId)
            return (
              <div
                key={achievementId}
                className="bg-gray-50 border-2 border-gray-200 rounded-xl p-4 opacity-60"
              >
                <div className="text-center">
                  <div className="text-4xl mb-2 grayscale">{achievement.icon}</div>
                  <h4 className="font-bold text-lg text-gray-500 mb-1">
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {achievement.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="bg-decoration absolute top-16 left-16 w-20 h-20 bg-purple-300 opacity-30"></div>
        <div className="bg-decoration absolute top-32 right-24 w-16 h-16 bg-blue-300 opacity-40"></div>
        <div className="bg-decoration absolute bottom-24 left-32 w-24 h-24 bg-pink-300 opacity-25"></div>
        <div className="bg-decoration absolute bottom-16 right-16 w-18 h-18 bg-indigo-300 opacity-35"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 p-6">
        <div className="flex items-center justify-between">
          <Button
            onClick={onGoBack}
            variant="outline"
            className="bg-white/80 hover:bg-white border-2 border-gray-300 flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Volver
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 text-center flex items-center gap-3">
            <User className="text-purple-500" size={48} />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Mi Perfil
            </span>
          </h1>
          <div className="w-20"></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="relative z-10 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  variant={selectedTab === tab.id ? "default" : "ghost"}
                  className={`mx-1 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 ${
                    selectedTab === tab.id 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <tab.icon size={20} />
                  {tab.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 px-6 pb-8">
        <div className="max-w-6xl mx-auto">
          {selectedTab === 'overview' && renderOverview()}
          {selectedTab === 'stats' && renderStats()}
          {selectedTab === 'achievements' && renderAchievements()}
        </div>
      </div>
    </div>
  )
}

export default ProfileSection

