import React from "react"

interface PinkHoverProps {
  children: React.ReactNode
  className?: string
}

export const PinkHover: React.FC<PinkHoverProps> = ({ children, className = "" }) => {
  return (
    <div
      className={`transition duration-300 rounded-2xl ${className}`}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 6px 20px rgba(219, 39, 119, 0.7)"; // pink-600 glow
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none"
      }}
    >
      {children}
    </div>
  )
}