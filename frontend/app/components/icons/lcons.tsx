interface LogoProps {
  className?: string;
}

export const Logo = ({ className }: LogoProps) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg"  
      viewBox="0 0 240 60" 
      className={className}
    >
      <defs>
        <linearGradient id="oceanGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          {/* Change string style to object style */}
          <stop offset="0%" style={{ stopColor: "#001F3F", stopOpacity: 1 }} /> 
          <stop offset="100%" style={{ stopColor: "#00E5FF", stopOpacity: 1 }} /> 
        </linearGradient>
      </defs>
      <g 
        id="wordmark" 
        fontFamily="Geist, Montserrat, sans-serif" 
        fontWeight="700" 
        fontSize="36" 
        fill="url(#oceanGradient)" 
        letterSpacing="1"
      >
        <text x="10" y="42" id="char-F">
          <tspan x="10" dy="0" fill="#001F3F">F</tspan>
          <tspan x="26" dy="-14" fontSize="18" fontFamily="monospace">]</tspan>
        </text>
        <text x="50" y="42">
          <tspan fill="#001F3F">I</tspan>
          <tspan fill="#001F3F">K</tspan>
          <tspan fill="#001F3F">E</tspan>
          <tspan fill="#001F3F">R</tspan>
        </text>
        <circle cx="58" cy="18" r="2.5" fill="#00E5FF" id="i-dot-glow">
          <animate attributeName="opacity" values="0.7; 1; 0.7" dur="3s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  );
};