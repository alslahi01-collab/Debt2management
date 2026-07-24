import React from 'react';

interface AppLogoProps {
  className?: string;
  size?: number;
  color?: string;
}

/**
 * App Logo Icon - Burgundy (#7A0C1E) document with edit pen icon
 * Match attached user logo design with transparent background
 */
export const AppLogo: React.FC<AppLogoProps> = ({
  className = 'w-8 h-8',
  size,
  color = '#7A0C1E',
}) => {
  const style = size ? { width: `${size}px`, height: `${size}px` } : undefined;

  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Transparent background canvas */}
      
      {/* Rounded Square Outer Container */}
      <path
        d="M 280 32 H 120 C 71.4 32 32 71.4 32 120 V 392 C 32 440.6 71.4 480 120 480 H 320 C 420 480 480 430 480 320 V 200"
        stroke={color}
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Folded page corner in bottom-right */}
      <path
        d="M 320 480 V 352 C 320 334.3 334.3 320 352 320 H 480"
        stroke={color}
        strokeWidth="36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Pencil / Pen tool running diagonally */}
      <path
        d="M 440 64 L 160 344 C 150 354 136 364 120 368 C 136 352 146 338 156 328 L 416 48 Z"
        fill={color}
      />
      <path
        d="M 440 56 L 168 328 C 158 338 142 350 120 356 C 126 334 138 318 148 308 L 420 36 C 435 21 460 21 475 36 C 490 51 490 76 475 91 L 440 56 Z"
        stroke={color}
        strokeWidth="32"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
};

export default AppLogo;
