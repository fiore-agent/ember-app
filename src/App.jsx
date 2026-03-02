import { useState, useEffect, useCallback } from 'react'
import './App.css'

// Get time-based color palette
function getTimeBasedColors() {
  const hour = new Date().getHours()
  
  // Night: 22:00 - 05:00
  if (hour >= 22 || hour < 5) {
    return {
      primary: '#1e3a5f',     // Cool Midnight Blue
      secondary: '#2d4a6f',
      glow: 'rgba(30, 58, 95, 0.6)',
      glowOuter: 'rgba(30, 58, 95, 0.2)',
      period: 'night'
    }
  }
  // Dawn: 05:00 - 07:00
  if (hour >= 5 && hour < 7) {
    return {
      primary: '#e879a9',     // Dusty Rose
      secondary: '#f08ab8',
      glow: 'rgba(232, 121, 169, 0.5)',
      glowOuter: 'rgba(232, 121, 169, 0.15)',
      period: 'dawn'
    }
  }
  // Morning: 07:00 - 11:00
  if (hour >= 7 && hour < 11) {
    return {
      primary: '#f97316',     // Soft Coral
      secondary: '#fb923c',
      glow: 'rgba(249, 115, 22, 0.5)',
      glowOuter: 'rgba(249, 115, 22, 0.15)',
      period: 'morning'
    }
  }
  // Midday: 11:00 - 15:00
  if (hour >= 11 && hour < 15) {
    return {
      primary: '#fbbf24',     // Bright Amber
      secondary: '#fcd34d',
      glow: 'rgba(251, 191, 36, 0.5)',
      glowOuter: 'rgba(251, 191, 36, 0.15)',
      period: 'midday'
    }
  }
  // Afternoon: 15:00 - 18:00
  if (hour >= 15 && hour < 18) {
    return {
      primary: '#d97706',     // Warm Amber
      secondary: '#f59e0b',
      glow: 'rgba(217, 119, 6, 0.5)',
      glowOuter: 'rgba(217, 119, 6, 0.15)',
      period: 'afternoon'
    }
  }
  // Golden Hour: 18:00 - 20:00
  if (hour >= 18 && hour < 20) {
    return {
      primary: '#c2410c',     // Deep Amber
      secondary: '#ea580c',
      glow: 'rgba(194, 65, 12, 0.6)',
      glowOuter: 'rgba(194, 65, 12, 0.2)',
      period: 'golden'
    }
  }
  // Evening: 20:00 - 22:00
  return {
    primary: '#9a3412',     // Deep Orange-Brown
    secondary: '#c2410c',
    glow: 'rgba(154, 52, 18, 0.5)',
    glowOuter: 'rgba(154, 52, 18, 0.15)',
    period: 'evening'
  }
}

function App() {
  const [colors, setColors] = useState(getTimeBasedColors())
  const [isPressed, setIsPressed] = useState(false)
  const [breathPhase, setBreathPhase] = useState(0) // 0 to 1
  const [showInfo, setShowInfo] = useState(false)
  
  // Update colors every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setColors(getTimeBasedColors())
    }, 60000)
    return () => clearInterval(interval)
  }, [])
  
  // Breathing animation
  useEffect(() => {
    let animationFrame
    let startTime = Date.now()
    const breathDuration = 5000 // 5 second breath cycle
    
    const animate = () => {
      const elapsed = Date.now() - startTime
      const cycle = (elapsed % breathDuration) / breathDuration
      // Smooth sine wave: 0 -> 1 -> 0
      const phase = (Math.sin(cycle * Math.PI * 2 - Math.PI / 2) + 1) / 2
      setBreathPhase(phase)
      animationFrame = requestAnimationFrame(animate)
    }
    
    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [])
  
  const handleInteractionStart = useCallback(() => {
    setIsPressed(true)
  }, [])
  
  const handleInteractionEnd = useCallback(() => {
    setIsPressed(false)
  }, [])
  
  // Calculate ember size based on breath and interaction
  const baseSize = 120
  const breathScale = 1 + breathPhase * 0.08 // 8% breath expansion
  const pressScale = isPressed ? 1.15 : 1      // 15% expansion on press
  const emberSize = baseSize * breathScale * pressScale
  
  // Glow intensity
  const glowIntensity = isPressed ? 1.5 : 1 + breathPhase * 0.3
  
  return (
    <div 
      className="app"
      onMouseDown={handleInteractionStart}
      onMouseUp={handleInteractionEnd}
      onMouseLeave={handleInteractionEnd}
      onTouchStart={handleInteractionStart}
      onTouchEnd={handleInteractionEnd}
    >
      {/* Outer glow layer */}
      <div 
        className="glow-outer"
        style={{
          width: emberSize * 3,
          height: emberSize * 3,
          background: `radial-gradient(circle, ${colors.glowOuter} 0%, transparent 70%)`,
          opacity: glowIntensity * 0.7
        }}
      />
      
      {/* Middle glow layer */}
      <div 
        className="glow-middle"
        style={{
          width: emberSize * 2,
          height: emberSize * 2,
          background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
          opacity: glowIntensity
        }}
      />
      
      {/* The ember itself */}
      <div 
        className="ember"
        style={{
          width: emberSize,
          height: emberSize * 1.15, // Slightly oval
          background: `radial-gradient(ellipse at 40% 30%, ${colors.secondary} 0%, ${colors.primary} 60%, ${colors.primary}88 100%)`,
          boxShadow: `
            0 0 ${20 * glowIntensity}px ${colors.glow},
            0 0 ${40 * glowIntensity}px ${colors.glow},
            0 0 ${60 * glowIntensity}px ${colors.glowOuter},
            inset 0 -${10 * breathPhase}px ${20}px rgba(0,0,0,0.3),
            inset 0 ${5 * breathPhase}px ${15}px rgba(255,255,255,0.1)
          `,
          transform: `rotate(${-15 + breathPhase * 2}deg)`
        }}
      />
      
      {/* Subtle highlight on ember */}
      <div 
        className="ember-highlight"
        style={{
          width: emberSize * 0.4,
          height: emberSize * 0.25,
          opacity: 0.15 + breathPhase * 0.1,
          top: `calc(50% - ${emberSize * 0.35}px)`,
          left: `calc(50% - ${emberSize * 0.1}px)`,
          transform: `rotate(-15deg)`
        }}
      />
      
      {/* Info toggle */}
      <button 
        className="info-toggle"
        onClick={(e) => {
          e.stopPropagation()
          setShowInfo(!showInfo)
        }}
      >
        {showInfo ? '×' : '?'}
      </button>
      
      {/* Info panel */}
      {showInfo && (
        <div className="info-panel" onClick={(e) => e.stopPropagation()}>
          <h2>Ember</h2>
          <p className="tagline">A living light.</p>
          <p>Touch to interact. Watch it breathe. It changes with the day.</p>
          <p className="period">Currently: {colors.period}</p>
          <p className="credits">No tracking. No accounts. Just warmth.</p>
        </div>
      )}
    </div>
  )
}

export default App
