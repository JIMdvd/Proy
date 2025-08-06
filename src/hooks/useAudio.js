import { useState, useRef, useEffect } from 'react'

export const useAudio = () => {
  const [isBackgroundMusicPlaying, setIsBackgroundMusicPlaying] = useState(false)
  const [isSoundEnabled, setIsSoundEnabled] = useState(true)
  const [volume, setVolume] = useState(0.5)
  
  const backgroundMusicRef = useRef(null)
  const successSoundRef = useRef(null)
  const errorSoundRef = useRef(null)

  // Inicializar audio al montar el componente
  useEffect(() => {
    // Cargar configuraciones guardadas
    const savedSoundEnabled = localStorage.getItem('soundEnabled')
    const savedVolume = localStorage.getItem('audioVolume')
    const savedMusicPlaying = localStorage.getItem('backgroundMusicPlaying')

    if (savedSoundEnabled !== null) {
      setIsSoundEnabled(JSON.parse(savedSoundEnabled))
    }
    if (savedVolume !== null) {
      setVolume(parseFloat(savedVolume))
    }
    if (savedMusicPlaying !== null) {
      setIsBackgroundMusicPlaying(JSON.parse(savedMusicPlaying))
    }

    // Crear elementos de audio
    backgroundMusicRef.current = new Audio('/background-music.wav')
    successSoundRef.current = new Audio('/success-sound.wav')
    errorSoundRef.current = new Audio('/error-sound.wav')

    // Configurar música de fondo
    if (backgroundMusicRef.current) {
      backgroundMusicRef.current.loop = true
      backgroundMusicRef.current.volume = volume * 0.3 // Música más suave
      
      // Auto-reproducir si estaba activada
      if (JSON.parse(savedMusicPlaying || 'false')) {
        backgroundMusicRef.current.play().catch(console.error)
      }
    }

    // Configurar sonidos de efectos
    if (successSoundRef.current) {
      successSoundRef.current.volume = volume
    }
    if (errorSoundRef.current) {
      errorSoundRef.current.volume = volume
    }

    return () => {
      // Limpiar al desmontar
      if (backgroundMusicRef.current) {
        backgroundMusicRef.current.pause()
        backgroundMusicRef.current = null
      }
      if (successSoundRef.current) {
        successSoundRef.current = null
      }
      if (errorSoundRef.current) {
        errorSoundRef.current = null
      }
    }
  }, [])

  // Actualizar volumen cuando cambie
  useEffect(() => {
    if (backgroundMusicRef.current) {
      backgroundMusicRef.current.volume = volume * 0.3
    }
    if (successSoundRef.current) {
      successSoundRef.current.volume = volume
    }
    if (errorSoundRef.current) {
      errorSoundRef.current.volume = volume
    }
    localStorage.setItem('audioVolume', volume.toString())
  }, [volume])

  // Guardar configuración de sonido
  useEffect(() => {
    localStorage.setItem('soundEnabled', JSON.stringify(isSoundEnabled))
  }, [isSoundEnabled])

  // Guardar estado de música de fondo
  useEffect(() => {
    localStorage.setItem('backgroundMusicPlaying', JSON.stringify(isBackgroundMusicPlaying))
  }, [isBackgroundMusicPlaying])

  const toggleBackgroundMusic = () => {
    if (!isSoundEnabled) return

    if (backgroundMusicRef.current) {
      if (isBackgroundMusicPlaying) {
        backgroundMusicRef.current.pause()
        setIsBackgroundMusicPlaying(false)
      } else {
        backgroundMusicRef.current.play().catch(console.error)
        setIsBackgroundMusicPlaying(true)
      }
    }
  }

  const playSuccessSound = () => {
    if (!isSoundEnabled || !successSoundRef.current) return
    
    successSoundRef.current.currentTime = 0
    successSoundRef.current.play().catch(console.error)
  }

  const playErrorSound = () => {
    if (!isSoundEnabled || !errorSoundRef.current) return
    
    errorSoundRef.current.currentTime = 0
    errorSoundRef.current.play().catch(console.error)
  }

  const toggleSound = () => {
    setIsSoundEnabled(!isSoundEnabled)
    
    // Si se desactiva el sonido, pausar música de fondo
    if (isSoundEnabled && backgroundMusicRef.current && isBackgroundMusicPlaying) {
      backgroundMusicRef.current.pause()
      setIsBackgroundMusicPlaying(false)
    }
  }

  const setAudioVolume = (newVolume) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume))
    setVolume(clampedVolume)
  }

  const playClickSound = () => {
    if (!isSoundEnabled) return
    
    // Crear un sonido de click simple usando Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1)
    
    gainNode.gain.setValueAtTime(volume * 0.1, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.1)
  }

  return {
    isBackgroundMusicPlaying,
    isSoundEnabled,
    volume,
    toggleBackgroundMusic,
    playSuccessSound,
    playErrorSound,
    toggleSound,
    setAudioVolume,
    playClickSound
  }
}

