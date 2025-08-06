import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Play, Plus, Minus, X, Divide, Clock, Trophy, Users, Sparkles, ArrowRight, Star, Target } from 'lucide-react'
import { useAudio } from '../hooks/useAudio.js'
import suma from '../assets/suma.png'
import resta from '../assets/restar.png'
import multiplicacion from '../assets/multiplicar.png'
import division from '../assets/dividir.png' 
// Importar imágenes
import mascotImage from '../assets/mascot.png'

const HomePage = ({ onStartGame }) => {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, 100])
  const y2 = useTransform(scrollY, [0, 300], [0, -100])

  const { toggleBackgroundMusic } = useAudio()

  // Componente para animaciones de scroll reveal
  const ScrollReveal = ({ children, delay = 0 }) => {
    const [isVisible, setIsVisible] = useState(false)
    
    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        },
        { threshold: 0.1 }
      )
      
      const element = document.getElementById(`scroll-${Math.random()}`)
      if (element) observer.observe(element)
      
      return () => observer.disconnect()
    }, [])

    return (
      <motion.div
        id={`scroll-${Math.random()}`}
        initial={{ opacity: 0, y: 50 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.6, delay }}
      >
        {children}
      </motion.div>
    )
  }

  // Componente para contadores animados
  const AnimatedCounter = ({ end, duration = 2 }) => {
    const [count, setCount] = useState(0)
    const [hasStarted, setHasStarted] = useState(false)

    useEffect(() => {
      if (!hasStarted) return

      let startTime = null
      const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
        setCount(Math.floor(progress * end))
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }, [hasStarted, end, duration])

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true)
          }
        },
        { threshold: 0.5 }
      )
      
      const element = document.getElementById(`counter-${end}`)
      if (element) observer.observe(element)
      
      return () => observer.disconnect()
    }, [hasStarted, end])

    return <span id={`counter-${end}`}>{count}</span>
  }

  const operations = [
    {
      id: 'suma',
      name: 'Suma',
      description: 'Aprende a sumar de forma divertida',
      icon: Plus,
      image: suma,
      color: 'from-green-400 to-green-600'
    },
    {
      id: 'resta',
      name: 'Resta',
      description: 'Domina las restas con ejercicios dinámicos',
      icon: Minus,
      image: resta,
      color: 'from-blue-400 to-blue-600'
    },
    {
      id: 'multiplicacion',
      name: 'Multiplicación',
      description: 'Multiplica tu conocimiento paso a paso',
      icon: X,
      image: multiplicacion,
      color: 'from-purple-400 to-purple-600'
    },
    {
      id: 'division',
      name: 'División',
      
      description: 'Divide y vencerás cualquier problema',
      icon: Divide,
      image: division,
      color: 'from-red-400 to-red-600'
    }
  ]

  const features = [
    {
      icon: Clock,
      title: "Desafíos Cronometrados",
      description: "Mejora tu velocidad mental con ejercicios contra reloj",
    },
    {
      icon: Trophy,
      title: "Sistema de Puntuación",
      description: "Gana puntos y compite contigo mismo",
    },
    {
      icon: Users,
      title: "Para Todas las Edades",
      description: "Diseñado para estudiantes de primaria y secundaria",
    },
    {
      icon: Sparkles,
      title: "Interfaz Atractiva",
      description: "Diseño moderno y colorido que motiva el aprendizaje",
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-x-hidden">
      {/* Elementos flotantes de fondo */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-16 left-16 text-6xl font-bold opacity-10 text-blue-500">+</div>
        <div className="absolute top-32 right-24 text-6xl font-bold opacity-10 text-purple-500">×</div>
        <div className="absolute bottom-24 left-32 text-6xl font-bold opacity-10 text-green-500">÷</div>
        <div className="absolute bottom-16 right-16 text-6xl font-bold opacity-10 text-orange-500">=</div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Elementos decorativos con parallax */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full opacity-20 blur-xl"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-purple-300 to-pink-400 rounded-full opacity-20 blur-xl"
        />

        <div className="text-center z-10 max-w-4xl mx-auto">
          {/* Mascota principal */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-8"
          >
            <div className="w-64 h-64 mx-auto flex items-center justify-center">
              <img 
                src={mascotImage} 
                alt="Mascota búho matemático" 
                className="w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Juegos
            </span>
            <br />
            <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
              Matemáticos
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto"
          >
            ¡Bienvenido a la jungla del saber! Aprende matemáticas de forma divertida e interactiva. 
            Perfecto para estudiantes de 3º y 4º grado de primaria.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button 
              onClick={onStartGame}
              size="lg" 
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <Play className="w-5 h-5 mr-2" />
              ¡Comenzar a Jugar!
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Sección de estadísticas */}
      <ScrollReveal>
        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  <AnimatedCounter end={1000} />+
                </div>
                <p className="text-gray-600">Problemas Resueltos</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                  <AnimatedCounter end={50} />+
                </div>
                <p className="text-gray-600">Estudiantes Activos</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">
                  <AnimatedCounter end={4} />
                </div>
                <p className="text-gray-600">Operaciones</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">
                  <AnimatedCounter end={95} />%
                </div>
                <p className="text-gray-600">Satisfacción</p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Sección de operaciones con imágenes */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Elige tu <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Aventura</span>
              </h2>
              
              {/* Imágenes de niños estudiando */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <img 
                    src="/kids-studying-1.png" 
                    alt="Niños estudiando matemáticas en el aula" 
                    className="w-full h-48 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="relative"
                >
                  <img 
                    src="/school-building.png" 
                    alt="Escuela primaria moderna" 
                    className="w-full h-48 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="relative"
                >
                  <img 
                    src="/kids-studying-2.png" 
                    alt="Niños jugando con números al aire libre" 
                    className="w-full h-48 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </motion.div>
              </div>
              
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Cada operación matemática es una nueva aventura. Selecciona la que quieras practicar y comienza tu viaje de aprendizaje.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {operations.map((operation, index) => (
              <ScrollReveal key={operation.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="group cursor-pointer"
                  onClick={onStartGame}
                >
                  <Card className="h-full bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                    <CardContent className="p-8 text-center">
                      <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${operation.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                        <operation.icon className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">{operation.name}</h3>
                      <p className="text-gray-600 mb-6">{operation.description}</p>
                      <Button className={`w-full bg-gradient-to-r ${operation.color} hover:shadow-lg transition-all duration-300`}>
                        Practicar <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de características */}
      <section className="py-20 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                ¿Por qué elegir <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Juegos Matemáticos</span>?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Nuestra plataforma está diseñada para hacer que el aprendizaje de las matemáticas sea divertido, efectivo y accesible para todos.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.2}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start space-x-6 p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 text-lg">{feature.description}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sección del equipo de desarrollo */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Nuestro <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Equipo</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Desarrolladores apasionados por la educación y la tecnología, trabajando para hacer el aprendizaje más divertido.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <ScrollReveal delay={0.2}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-32 h-32 mx-auto mb-6 relative">
                  <img 
                    src="/developer-placeholder-1.png" 
                    alt="Placeholder para desarrollador 1" 
                    className="w-full h-full object-cover rounded-full shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent rounded-full"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Desarrollador Principal</h3>
                <p className="text-blue-600 font-semibold mb-3">Frontend & UX/UI</p>
                <p className="text-gray-600">
                  Especialista en crear experiencias de usuario intuitivas y atractivas para el aprendizaje interactivo.
                </p>
                <div className="mt-4 text-sm text-gray-500">
                  📧 Agrega tu foto aquí
                </div>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-32 h-32 mx-auto mb-6 relative">
                  <img 
                    src="/developer-placeholder-2.png" 
                    alt="Placeholder para desarrollador 2" 
                    className="w-full h-full object-cover rounded-full shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-500/20 to-transparent rounded-full"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Desarrollador Backend</h3>
                <p className="text-green-600 font-semibold mb-3">Backend & Algoritmos</p>
                <p className="text-gray-600">
                  Experto en lógica de juegos y algoritmos educativos que hacen que el aprendizaje sea efectivo y divertido.
                </p>
                <div className="mt-4 text-sm text-gray-500">
                  📧 Agrega tu foto aquí
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Call to Action Final */}
      <ScrollReveal>
        <section className="py-20 bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 text-white">
          <div className="max-w-4xl mx-auto text-center px-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                ¿Listo para la Aventura?
              </h2>
              <p className="text-xl md:text-2xl mb-8 opacity-90">
                Únete a miles de estudiantes que ya están mejorando sus habilidades matemáticas de forma divertida.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={onStartGame}
                  size="lg" 
                  className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  <Star className="w-5 h-5 mr-2" />
                  ¡Empezar Ahora!
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  )
}

export default HomePage

