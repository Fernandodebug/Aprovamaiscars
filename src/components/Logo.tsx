import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = '' }: LogoProps) {
  return (
    <svg viewBox="-20 -20 440 300" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        {/* Silver Metallic Gradient for Swoosh, Car, and Text */}
        <linearGradient id="silverGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#e2e8f0" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>

        {/* Enhanced Gold Metallic Gradient for Checkmark and Details */}
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFEB85" />
          <stop offset="25%" stopColor="#FFC107" />
          <stop offset="50%" stopColor="#D48806" />
          <stop offset="75%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FFF280" />
        </linearGradient>
        
        {/* Text-specific Gold Gradient for "MAIS CARS" */}
        <linearGradient id="goldTextGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>

        <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.8"/>
        </filter>
        
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <g transform="translate(0, -30)">
        {/* Outer Gold Swoosh */}
        <path d="M 40 180 A 160 160 0 0 1 360 180" fill="none" stroke="url(#goldGrad)" strokeWidth="4" strokeLinecap="round" filter="url(#dropShadow)" />
        
        {/* Inner Silver Swoosh */}
        <path d="M 60 170 A 140 140 0 0 1 340 170" fill="none" stroke="url(#silverGrad)" strokeWidth="12" strokeLinecap="round" filter="url(#dropShadow)" />

        {/* Ferrari Frontal Silhouette Base Layer */}
        <path 
          d="M 160 95
             C 180 92, 220 92, 240 95
             C 255 105, 260 115, 265 120
             C 280 118, 295 125, 305 135
             C 315 145, 315 160, 310 165
             L 90 165
             C 85 160, 85 145, 95 135
             C 105 125, 120 118, 135 120
             C 140 115, 145 105, 160 95 Z"
          fill="#000000" 
        />
        
        {/* Ferrari Frontal Main Body Outline */}
        <path 
          d="M 160 95
             C 180 92, 220 92, 240 95
             C 255 105, 260 115, 265 120
             C 280 118, 295 125, 305 135
             C 315 145, 315 160, 310 165
             L 90 165
             C 85 160, 85 145, 95 135
             C 105 125, 120 118, 135 120
             C 140 115, 145 105, 160 95 Z"
          fill="none" 
          stroke="url(#silverGrad)" 
          strokeWidth="3" 
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#dropShadow)" 
        />

        {/* Frontal Windshield */}
        <path d="M 160 98 C 180 95, 220 95, 240 98 C 248 108, 255 115, 255 115 C 200 120, 200 120, 145 115 C 145 115, 152 108, 160 98 Z" fill="none" stroke="url(#silverGrad)" strokeWidth="2" opacity="0.8" />
        
        {/* Hood Character Lines */}
        <path d="M 175 118 C 170 130, 170 145, 165 155" fill="none" stroke="url(#silverGrad)" strokeWidth="1.5" opacity="0.6" />
        <path d="M 225 118 C 230 130, 230 145, 235 155" fill="none" stroke="url(#silverGrad)" strokeWidth="1.5" opacity="0.6" />

        {/* Front Grille and Air Intakes */}
        <path d="M 145 155 C 170 150, 230 150, 255 155 C 255 160, 240 165, 200 165 C 160 165, 145 160, 145 155 Z" fill="none" stroke="url(#silverGrad)" strokeWidth="2" opacity="0.9" />

        {/* Side Intakes / Splitter */}
        <path d="M 95 155 C 110 155, 130 155, 140 160" fill="none" stroke="url(#silverGrad)" strokeWidth="1.5" />
        <path d="M 305 155 C 290 155, 270 155, 260 160" fill="none" stroke="url(#silverGrad)" strokeWidth="1.5" />

        {/* Bold Underbody Line */}
        <path d="M 85 165 L 315 165" fill="none" stroke="url(#silverGrad)" strokeWidth="3" filter="url(#dropShadow)" opacity="0.8" />

        {/* Mirrors */}
        <path d="M 138 116 L 115 110 L 110 114 L 132 118" fill="none" stroke="url(#silverGrad)" strokeWidth="1.5" />
        <path d="M 262 116 L 285 110 L 290 114 L 268 118" fill="none" stroke="url(#silverGrad)" strokeWidth="1.5" />

        {/* Wide Stance Tires */}
        <path d="M 91 145 C 91 155, 93 165, 95 165 L 110 165 C 108 155, 108 145, 110 145" fill="none" stroke="url(#silverGrad)" strokeWidth="2" opacity="0.6" />
        <path d="M 309 145 C 309 155, 307 165, 305 165 L 290 165 C 292 155, 292 145, 290 145" fill="none" stroke="url(#silverGrad)" strokeWidth="2" opacity="0.6" />

        {/* Headlights (Angled Ferrari style) */}
        <path d="M 140 122 L 125 145 L 115 142 L 130 120 Z" fill="none" stroke="#fff" strokeWidth="1.5" filter="url(#glow)" />
        <path d="M 260 122 L 275 145 L 285 142 L 270 120 Z" fill="none" stroke="#fff" strokeWidth="1.5" filter="url(#glow)" />
        
        {/* Headlight inner glows */}
        <path d="M 132 128 L 127 140" stroke="#fff" strokeWidth="2" filter="url(#glow)" />
        <path d="M 268 128 L 273 140" stroke="#fff" strokeWidth="2" filter="url(#glow)" />

        {/* Luxurious Gold Checkmark (Protrudes further and is sharper) */}
        <path d="M 180 140 L 210 185 L 320 60 L 290 50 L 205 150 L 190 125 Z" fill="url(#goldGrad)" filter="url(#dropShadow)" />
      </g>

      {/* Integrated Text: APROVA */}
      {/* Placed tighter to the graphic, bolder, wider */}
      <text x="200" y="210" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="76" fontStyle="italic" fill="url(#silverGrad)" textAnchor="middle" letterSpacing="-2" filter="url(#dropShadow)">APROVA</text>
      
      {/* Integrated Text: MAIS CARS */}
      {/* Left decorative speedlines */}
      <path d="M 60 230 L 100 230 L 95 236 L 55 236 Z" fill="url(#goldGrad)" filter="url(#dropShadow)" />
      <path d="M 55 242 L 95 242 L 90 248 L 50 248 Z" fill="url(#goldGrad)" filter="url(#dropShadow)" />
      
      {/* Central "MAIS CARS" text */}
      <text x="200" y="244" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="30" fontStyle="italic" fill="url(#goldTextGrad)" textAnchor="middle" letterSpacing="6" filter="url(#dropShadow)">MAIS CARS</text>

      {/* Right decorative speedlines */}
      <path d="M 340 230 L 300 230 L 305 236 L 345 236 Z" fill="url(#goldGrad)" filter="url(#dropShadow)" />
      <path d="M 345 242 L 305 242 L 310 248 L 350 248 Z" fill="url(#goldGrad)" filter="url(#dropShadow)" />
    </svg>
  );
}
