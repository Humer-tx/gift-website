import { SVGProps } from "react";

export function LogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 150"
      {...props}
    >
      <g fill="currentColor">
        {/* House shape */}
        <path fill="#2A4494" d="M40 70 L40 140 L160 140 L160 70 L100 30 Z" />
        
        {/* Inner house */}
        <path fill="#4EA5D9" d="M50 75 L50 140 L150 140 L150 75 L100 42 Z" />

        {/* Window */}
        <path fill="#122C34" d="M90 85 h 20 v 20 h -20 z" />
        <path fill="#122C34" d="M98 85 v 20" stroke="#4EA5D9" strokeWidth="2" />
        <path fill="#122C34" d="M90 95 h 20" stroke="#4EA5D9" strokeWidth="2" />

        {/* Car body */}
        <path 
          d="M20 115 C 25 100, 40 95, 55 98 L 140 98 C 150 95, 170 105, 175 118 L 180 130 L 15 130 Z" 
          fill="#224870"
        />
        {/* Car windows */}
        <path d="M60 100 L 80 100 L 90 115 L 55 115 Z" fill="hsl(var(--card))" />
        <path d="M95 100 L 130 100 L 140 115 L 95 115 Z" fill="hsl(var(--card))" />
        <path d="M140 105 L 145 103 C 150 105, 155 110, 150 115 L 142 115 Z" fill="hsl(var(--card))" />

        {/* Wheels */}
        <circle cx="50" cy="130" r="10" fill="#E0E0E0" />
        <circle cx="50" cy="130" r="5" fill="#A0A0A0" />
        <circle cx="150" cy="130" r="10" fill="#E0E0E0" />
        <circle cx="150" cy="130" r="5" fill="#A0A0A0" />

        {/* Bow */}
        <path 
          d="M100 28 C 80 20, 80 0, 100 10 C 120 0, 120 20, 100 28 Z"
          fill="#4EA5D9"
          stroke="#2A4494"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}
