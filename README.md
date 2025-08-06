# 🎮 Juegos Matemáticos - Versión Final

Una aplicación educativa interactiva diseñada para hacer que el aprendizaje de las matemáticas sea divertido y efectivo para estudiantes de 3º y 4º grado de primaria.

## ✨ Características Principales

### 🎯 Juegos Matemáticos
- **Suma**: Ejercicios de suma con diferentes niveles de dificultad
- **Resta**: Problemas de resta adaptados al nivel del estudiante
- **Multiplicación**: Tablas de multiplicar de forma interactiva
- **División**: División básica con retroalimentación inmediata

### 🏆 Sistema de Gamificación
- **Puntuación**: Sistema de puntos con bonificaciones por rachas
- **Logros**: Desbloqueo de logros por diferentes hitos
- **Niveles**: Progresión del jugador basada en puntos acumulados
- **Estadísticas**: Seguimiento detallado del progreso

### 🎨 Diseño Atractivo
- **Interfaz Moderna**: Diseño colorido y atractivo para niños
- **Animaciones**: Transiciones suaves y efectos visuales
- **Responsive**: Compatible con dispositivos móviles y de escritorio
- **Mascota**: Búho matemático como guía del aprendizaje

### 📊 Funcionalidades Avanzadas
- **Perfil de Usuario**: Seguimiento personalizado del progreso
- **Configuraciones**: Ajustes de dificultad y preferencias
- **Teoría**: Sección educativa con conceptos matemáticos
- **Almacenamiento Local**: Persistencia de datos sin necesidad de servidor

## 🚀 Tecnologías Utilizadas

- **React 18**: Framework principal de la aplicación
- **Vite**: Herramienta de construcción y desarrollo
- **Framer Motion**: Animaciones y transiciones
- **Lucide React**: Iconografía moderna
- **Tailwind CSS**: Estilos y diseño responsive
- **LocalStorage**: Persistencia de datos del usuario

## 📁 Estructura del Proyecto

```
juegos-matematicos-final/
├── src/
│   ├── components/           # Componentes React
│   │   ├── HomePage.jsx     # Página principal
│   │   ├── GameMenu.jsx     # Menú de selección de juegos
│   │   ├── MathGame.jsx     # Motor principal del juego
│   │   ├── ProfileSection.jsx # Perfil y estadísticas
│   │   ├── TheorySection.jsx  # Sección educativa
│   │   ├── SettingsSection.jsx # Configuraciones
│   │   ├── LoadingScreen.jsx  # Pantalla de carga
│   │   └── AchievementNotification.jsx # Notificaciones de logros
│   ├── hooks/               # Hooks personalizados
│   │   ├── useGameStats.js  # Gestión de estadísticas
│   │   └── useAudio.js      # Gestión de audio
│   ├── assets/              # Recursos estáticos
│   │   └── mascot.png       # Imagen de la mascota
│   ├── App.jsx              # Componente principal
│   ├── App.css              # Estilos globales
│   └── main.jsx             # Punto de entrada
├── public/                  # Archivos públicos
├── dist/                    # Build de producción
└── package.json             # Dependencias y scripts
```

## 🎮 Características del Juego

### Sistema de Puntuación
- **Puntos Base**: 10 puntos por respuesta correcta
- **Bonificación por Racha**: +2 puntos adicionales por cada respuesta consecutiva correcta
- **Penalización por Pista**: -5 puntos al usar una pista
- **Tiempo Límite**: 60 segundos por partida (configurable)

### Niveles de Dificultad
- **Fácil**: Números del 1 al 10
- **Medio**: Números del 1 al 50
- **Difícil**: Números del 1 al 100

### Sistema de Logros
- **Primer Juego**: Completar el primer juego
- **Racha de 5**: Conseguir 5 respuestas correctas seguidas
- **Primer Centenar**: Alcanzar 100 puntos totales
- **Juego Perfecto**: Completar un juego con 100% de precisión
- **Jugador Dedicado**: Jugar 10 partidas

## 🛠️ Instalación y Desarrollo

### Prerrequisitos
- Node.js 18 o superior
- npm o pnpm

### Instalación
```bash
# Clonar el repositorio
git clone [url-del-repositorio]

# Navegar al directorio
cd juegos-matematicos-final

# Instalar dependencias
npm install
# o
pnpm install
```

### Desarrollo
```bash
# Iniciar servidor de desarrollo
npm run dev
# o
pnpm run dev
```

### Construcción para Producción
```bash
# Construir la aplicación
npm run build
# o
pnpm run build
```

## 📱 Compatibilidad

- **Navegadores**: Chrome, Firefox, Safari, Edge (versiones modernas)
- **Dispositivos**: Desktop, tablet, móvil
- **Resoluciones**: Responsive desde 320px hasta 4K

## 🎯 Objetivos Educativos

### Habilidades Matemáticas
- Operaciones básicas (suma, resta, multiplicación, división)
- Cálculo mental rápido
- Reconocimiento de patrones numéricos
- Resolución de problemas

### Habilidades Cognitivas
- Concentración y atención
- Memoria de trabajo
- Velocidad de procesamiento
- Toma de decisiones bajo presión

## 🔧 Configuraciones Disponibles

### Ajustes de Juego
- **Dificultad**: Fácil, Medio, Difícil
- **Tiempo de Juego**: 30s, 60s, 90s, 120s
- **Sonido**: Activar/desactivar efectos de sonido
- **Pistas**: Habilitar/deshabilitar sistema de pistas

### Personalización
- **Tema Visual**: Colores y animaciones
- **Velocidad de Animaciones**: Rápida, normal, lenta
- **Tamaño de Fuente**: Pequeña, mediana, grande

## 📈 Métricas y Análisis

### Estadísticas Individuales
- Puntuación total acumulada
- Mejor puntuación por sesión
- Precisión promedio por operación
- Tiempo total de juego
- Racha máxima conseguida

### Progreso del Aprendizaje
- Evolución de la precisión en el tiempo
- Mejora en velocidad de respuesta
- Distribución de errores por tipo de operación
- Logros desbloqueados

## 🎨 Diseño y UX

### Principios de Diseño
- **Simplicidad**: Interfaz clara y fácil de navegar
- **Consistencia**: Elementos visuales coherentes
- **Feedback**: Retroalimentación inmediata y clara
- **Accesibilidad**: Diseño inclusivo para todos los usuarios

### Paleta de Colores
- **Primarios**: Azul (#3B82F6), Verde (#10B981), Púrpura (#8B5CF6)
- **Secundarios**: Naranja (#F59E0B), Rosa (#EC4899), Rojo (#EF4444)
- **Neutros**: Grises para texto y fondos

## 🔒 Privacidad y Seguridad

- **Sin Registro**: No requiere crear cuentas ni proporcionar datos personales
- **Almacenamiento Local**: Todos los datos se guardan localmente en el dispositivo
- **Sin Conexión**: Funciona completamente offline después de la carga inicial
- **Seguro para Niños**: Sin publicidad ni enlaces externos

## 🚀 Futuras Mejoras

### Funcionalidades Planificadas
- **Modo Multijugador**: Competencias entre estudiantes
- **Más Operaciones**: Fracciones, decimales, geometría básica
- **Reportes para Maestros**: Dashboard para educadores
- **Integración con LMS**: Compatibilidad con sistemas educativos

### Mejoras Técnicas
- **PWA**: Aplicación web progresiva para instalación
- **Sincronización en la Nube**: Backup opcional de progreso
- **Análisis Avanzado**: Machine learning para personalización
- **Accesibilidad Mejorada**: Soporte para lectores de pantalla

## 📞 Soporte y Contribuciones

### Reportar Problemas
Si encuentras algún error o tienes sugerencias, por favor:
1. Describe el problema detalladamente
2. Incluye pasos para reproducir el error
3. Especifica el navegador y dispositivo utilizado

### Contribuir al Proyecto
Las contribuciones son bienvenidas:
1. Fork del repositorio
2. Crear una rama para tu feature
3. Commit de los cambios
4. Push a la rama
5. Crear un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- **Educadores**: Por sus valiosos comentarios y sugerencias
- **Estudiantes**: Por probar la aplicación y proporcionar feedback
- **Comunidad Open Source**: Por las herramientas y librerías utilizadas

---

**¡Hecho con ❤️ para hacer las matemáticas más divertidas!**

