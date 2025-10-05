"use client"

import React from "react"

interface HeroProps {
  title: string
  subtitle?: string
  description?: string
  backgroundImage?: string
  className?: string
  showButtons?: boolean
  primaryButtonText?: string
  secondaryButtonText?: string
  onPrimaryClick?: () => void
  onSecondaryClick?: () => void
}

const Hero: React.FC<HeroProps> = ({ 
  title, 
  subtitle, 
  description,
  backgroundImage, 
  className = "",
  showButtons = false,
  primaryButtonText = "Get Started",
  secondaryButtonText = "Learn More",
  onPrimaryClick,
  onSecondaryClick
}) => {
  const backgroundStyle = backgroundImage 
    ? {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }
    : {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }

  return (
    <section 
      className={`relative py-20 md:py-32 text-white ${className}`}
      style={backgroundStyle}
    >
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg text-bruk-gradient">{title}</h1>
        {subtitle && (
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto drop-shadow-md mb-4">
            {subtitle}
          </p>
        )}
        {description && (
          <p className="text-lg md:text-xl opacity-80 max-w-4xl mx-auto drop-shadow-md mb-8">
            {description}
          </p>
        )}
        {showButtons && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <button 
              onClick={onPrimaryClick}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              <i className="fas fa-play"></i>
              {primaryButtonText}
            </button>
            <button 
              onClick={onSecondaryClick}
              className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              <i className="fas fa-users"></i>
              {secondaryButtonText}
            </button>
          </div>
        )}
      </div>
      
      {/* Decorative overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none" />
    </section>
  )
}

export default Hero