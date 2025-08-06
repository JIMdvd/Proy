import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Award } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

const AchievementNotification = ({ achievement, onClose, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setIsVisible(true)
    }, delay)

    const hideTimer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onClose, 300)
    }, delay + 4000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [delay, onClose])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(onClose, 300)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 300, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 300, scale: 0.8 }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 30 
          }}
          className="fixed top-4 right-4 z-50 max-w-sm"
        >
          <div className="bg-white/95 backdrop-blur-sm border-2 border-yellow-200 rounded-2xl shadow-2xl p-6 relative overflow-hidden">
            {/* Efecto de brillo de fondo */}
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-100 via-orange-100 to-yellow-100 opacity-50"></div>
            
            {/* Botón de cerrar */}
            <Button
              onClick={handleClose}
              variant="ghost"
              size="sm"
              className="absolute top-2 right-2 w-6 h-6 p-0 hover:bg-yellow-100"
            >
              <X className="w-4 h-4" />
            </Button>

            <div className="relative z-10">
              {/* Header con icono */}
              <div className="flex items-center gap-3 mb-3">
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 0.6,
                    repeat: 2,
                    ease: "easeInOut"
                  }}
                  className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Award className="w-6 h-6 text-white" />
                </motion.div>
                
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">¡Nuevo Logro!</h3>
                  <p className="text-sm text-gray-600">Has desbloqueado:</p>
                </div>
              </div>

              {/* Contenido del logro */}
              <div className="bg-white/80 rounded-xl p-4 border border-yellow-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{achievement.icon}</span>
                  <div>
                    <h4 className={`font-bold text-lg ${achievement.color}`}>
                      {achievement.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Efectos de partículas */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ 
                      opacity: 0, 
                      scale: 0,
                      x: Math.random() * 200 - 100,
                      y: Math.random() * 200 - 100
                    }}
                    animate={{ 
                      opacity: [0, 1, 0], 
                      scale: [0, 1, 0],
                      y: [0, -50]
                    }}
                    transition={{ 
                      duration: 2,
                      delay: i * 0.2,
                      ease: "easeOut"
                    }}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${30 + (i % 2) * 20}%`
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Borde brillante animado */}
            <motion.div
              animate={{ 
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 border-2 border-yellow-300 rounded-2xl pointer-events-none"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default AchievementNotification

