import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { motion } from 'framer-motion'
import { Settings, Volume2, VolumeX, Sun, Moon, ArrowLeft, RotateCcw, Info, Clock, Target, User } from 'lucide-react'

const SettingsSection = ({ onGoBack }) => {
  const [settings, setSettings] = useState({
    soundEnabled: true,
    musicEnabled: true,
    darkMode: false,
    difficulty: 'medium',
    gameTime: 60,
    showHints: true,
    playerName: 'Estudiante',
    grade: '3º Grado'
  })

  // Cargar configuraciones del localStorage al montar el componente
  useEffect(() => {
    const savedSettings = localStorage.getItem('mathGameSettings')
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings)
        setSettings(prevSettings => ({
          ...prevSettings,
          ...parsedSettings
        }))
      } catch (error) {
        console.error('Error loading settings:', error)
      }
    }
  }, [])

  // Guardar configuraciones en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('mathGameSettings', JSON.stringify(settings))
  }, [settings])

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }))
  }

  const resetSettings = () => {
    const defaultSettings = {
      soundEnabled: true,
      musicEnabled: true,
      darkMode: false,
      difficulty: 'medium',
      gameTime: 60,
      showHints: true,
      playerName: 'Estudiante',
      grade: '3º Grado'
    }
    setSettings(defaultSettings)
    localStorage.setItem('mathGameSettings', JSON.stringify(defaultSettings))
  }

  const handleNameChange = (e) => {
    const name = e.target.value.slice(0, 20) // Limitar a 20 caracteres
    handleSettingChange('playerName', name)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-100 to-purple-100 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-16 left-16 w-20 h-20 bg-blue-300 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-32 right-24 w-16 h-16 bg-purple-300 rounded-full opacity-40 animate-bounce"></div>
        <div className="absolute bottom-24 left-32 w-24 h-24 bg-gray-300 rounded-full opacity-25 animate-pulse delay-1000"></div>
        <div className="absolute bottom-16 right-16 w-18 h-18 bg-indigo-300 rounded-full opacity-35 animate-bounce delay-500"></div>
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
            <Settings className="text-gray-600" size={48} />
            <span className="bg-gradient-to-r from-gray-600 to-blue-600 bg-clip-text text-transparent">
              Configuración
            </span>
          </h1>
          <div className="w-20"></div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 px-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl text-gray-700 text-center mb-12 max-w-3xl mx-auto"
          >
            Personaliza tu experiencia de juego ajustando estas configuraciones.
          </motion.p>

          <div className="space-y-6">
            {/* Perfil del jugador */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <User className="text-purple-500" size={32} />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Perfil del Jugador</h3>
                  <p className="text-gray-600">Personaliza tu información</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                  <input
                    type="text"
                    value={settings.playerName}
                    onChange={handleNameChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none transition-colors"
                    placeholder="Tu nombre"
                    maxLength={20}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Grado</label>
                  <select
                    value={settings.grade}
                    onChange={(e) => handleSettingChange('grade', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none transition-colors"
                  >
                    <option value="1º Grado">1º Grado</option>
                    <option value="2º Grado">2º Grado</option>
                    <option value="3º Grado">3º Grado</option>
                    <option value="4º Grado">4º Grado</option>
                    <option value="5º Grado">5º Grado</option>
                    <option value="6º Grado">6º Grado</option>
                  </select>
                </div>
              </div>
            </motion.div>

            {/* Audio */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <Volume2 className="text-green-500" size={32} />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Audio</h3>
                  <p className="text-gray-600">Configuración de sonido y música</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    {settings.soundEnabled ? (
                      <Volume2 className="text-green-500" size={24} />
                    ) : (
                      <VolumeX className="text-red-500" size={24} />
                    )}
                    <span className="font-medium">Efectos de Sonido</span>
                  </div>
                  <Button
                    onClick={() => handleSettingChange('soundEnabled', !settings.soundEnabled)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      settings.soundEnabled
                        ? 'bg-green-500 hover:bg-green-600 text-white'
                        : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
                    }`}
                  >
                    {settings.soundEnabled ? 'ON' : 'OFF'}
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    {settings.musicEnabled ? (
                      <Volume2 className="text-blue-500" size={24} />
                    ) : (
                      <VolumeX className="text-red-500" size={24} />
                    )}
                    <span className="font-medium">Música de Fondo</span>
                  </div>
                  <Button
                    onClick={() => handleSettingChange('musicEnabled', !settings.musicEnabled)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      settings.musicEnabled
                        ? 'bg-blue-500 hover:bg-blue-600 text-white'
                        : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
                    }`}
                  >
                    {settings.musicEnabled ? 'ON' : 'OFF'}
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Dificultad */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <Target className="text-purple-500" size={32} />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Dificultad del Juego</h3>
                  <p className="text-gray-600">Ajustar el nivel de dificultad de los problemas</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { value: 'easy', label: 'Fácil', desc: 'Números del 1-10', color: 'green' },
                  { value: 'medium', label: 'Medio', desc: 'Números del 1-50', color: 'yellow' },
                  { value: 'hard', label: 'Difícil', desc: 'Números del 1-100', color: 'red' }
                ].map((level) => (
                  <Button
                    key={level.value}
                    onClick={() => handleSettingChange('difficulty', level.value)}
                    className={`p-4 h-auto rounded-xl font-semibold transition-all duration-300 flex flex-col items-center gap-2 ${
                      settings.difficulty === level.value
                        ? `bg-${level.color}-500 hover:bg-${level.color}-600 text-white`
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                    }`}
                  >
                    <span className="text-lg">{level.label}</span>
                    <span className="text-sm opacity-80">{level.desc}</span>
                  </Button>
                ))}
              </div>
            </motion.div>

            {/* Tiempo de juego */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <Clock className="text-orange-500" size={32} />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Duración del Juego</h3>
                  <p className="text-gray-600">Tiempo límite para cada partida</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: 30, label: '30s', desc: 'Rápido' },
                  { value: 60, label: '1m', desc: 'Normal' },
                  { value: 90, label: '1.5m', desc: 'Relajado' },
                  { value: 120, label: '2m', desc: 'Sin prisa' }
                ].map((time) => (
                  <Button
                    key={time.value}
                    onClick={() => handleSettingChange('gameTime', time.value)}
                    className={`p-4 h-auto rounded-xl font-semibold transition-all duration-300 flex flex-col items-center gap-1 ${
                      settings.gameTime === time.value
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                    }`}
                  >
                    <span className="text-lg">{time.label}</span>
                    <span className="text-xs opacity-80">{time.desc}</span>
                  </Button>
                ))}
              </div>
            </motion.div>

            {/* Ayudas */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Info className="text-blue-500" size={32} />
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Ayudas Visuales</h3>
                    <p className="text-gray-600">Mostrar pistas y ayudas durante el juego</p>
                  </div>
                </div>
                <Button
                  onClick={() => handleSettingChange('showHints', !settings.showHints)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    settings.showHints
                      ? 'bg-blue-500 hover:bg-blue-600 text-white'
                      : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
                  }`}
                >
                  {settings.showHints ? 'Activadas' : 'Desactivadas'}
                </Button>
              </div>
            </motion.div>

            {/* Botón de resetear */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <Button
                onClick={resetSettings}
                variant="outline"
                className="px-8 py-4 rounded-xl font-semibold border-2 border-red-300 text-red-600 hover:bg-red-50 flex items-center gap-2 mx-auto"
              >
                <RotateCcw size={20} />
                Restablecer Configuración
              </Button>
              <p className="text-sm text-gray-500 mt-2">
                Esto restaurará todas las configuraciones a sus valores predeterminados
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsSection

