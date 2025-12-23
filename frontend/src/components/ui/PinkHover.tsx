import React from "react"

interface PinkHoverProps {
  children: React.ReactNode
  className?: string
}

export const PinkHover: React.FC<PinkHoverProps> = ({ children, className = "" }) => {
  return (
    <div
      className={`transition duration-200 rounded-2xl ${className}`}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(219, 39, 119, 0.12)"; // subtle pink glow
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none"
      }}
    >
      {children}
    </div>
  )
}