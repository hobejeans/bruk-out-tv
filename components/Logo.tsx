"use client"

import React from "react"
import Image from "next/image"

interface LogoProps {
  src?: string
  alt?: string
  width?: number
  height?: number
  className?: string
  showText?: boolean
}

const Logo = ({ 
  src, 
  alt = "Bruk Out TV Logo", 
  width = 40, 
  height = 40, 
  className = "", 
  showText = true 
}: LogoProps) => {
  const [imageError, setImageError] = React.useState(false)
  const [imageLoaded, setImageLoaded] = React.useState(false)

  // If no src provided or image failed to load, show fallback
  const showFallback = !src || imageError || !imageLoaded

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Image or Fallback */}
      <div className="relative" style={{ width, height }}>
        {src && !imageError && (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={`object-contain transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true)
              setImageLoaded(false)
            }}
            priority
          />
        )}
        
        {/* Fallback TV Icon */}
        {showFallback && (
          <div 
            className={`w-full h-full bg-yellow-500 rounded-full flex justify-center items-center transition-opacity duration-300 ${
              showFallback ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ width, height }}
          >
            <i className="fas fa-tv text-black text-lg"></i>
          </div>
        )}
      </div>

      {/* Brand Text */}
      {showText && (
        <h1 className="text-2xl font-bold rasta-gradient">BRUK OUT TV</h1>
      )}
    </div>
  )
}

export default Logo