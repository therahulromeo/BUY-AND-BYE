import React from 'react';

/**
 * Cute AI Fashion Robot Mascot for Buy & Bye
 * Palette:
 * - Primary Cobalt Blue: #2563EB / #1D4ED8
 * - Warm Gold / Yellow: #F59E0B / #FDE047
 * - Slate Visor: #0F172A
 * - Glowing Friendly Eyes: #60A5FA / #FFFFFF
 * - Cheeks: #FCA5A5
 * - Gentleman Bowtie: #F59E0B
 */
export default function CuteAIRobot({ size = 36, className = '', style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        flexShrink: 0,
        filter: 'drop-shadow(0 2px 5px rgba(37,99,235,0.25))',
        ...style,
      }}
    >
      {/* Antenna */}
      <line x1="50" y1="20" x2="50" y2="8" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="8" r="5.5" fill="#F59E0B" />
      <circle cx="50" cy="8" r="2.5" fill="#FEF08A" />

      {/* Head (Rounded Cobalt Blue) */}
      <rect x="20" y="20" width="60" height="50" rx="16" fill="#2563EB" />
      <rect x="25" y="22" width="50" height="4" rx="2" fill="#60A5FA" fillOpacity="0.6" />

      {/* Ear Headphone Nodes (Yellow & Slate) */}
      <rect x="14" y="34" width="7" height="22" rx="3.5" fill="#F59E0B" />
      <rect x="16" y="38" width="3" height="14" rx="1.5" fill="#0F172A" />
      <rect x="79" y="34" width="7" height="22" rx="3.5" fill="#F59E0B" />
      <rect x="81" y="38" width="3" height="14" rx="1.5" fill="#0F172A" />

      {/* Dark Visor Screen */}
      <rect x="26" y="28" width="48" height="34" rx="10" fill="#0F172A" />

      {/* Friendly Glowing Eyes with Highlights */}
      <ellipse cx="38" cy="43" rx="4.5" ry="6" fill="#60A5FA" />
      <circle cx="36.5" cy="41" r="1.8" fill="#FFFFFF" />
      <ellipse cx="62" cy="43" rx="4.5" ry="6" fill="#60A5FA" />
      <circle cx="60.5" cy="41" r="1.8" fill="#FFFFFF" />

      {/* Cheerful Blush Marks */}
      <ellipse cx="32" cy="51" rx="3.5" ry="1.8" fill="#FCA5A5" fillOpacity="0.85" />
      <ellipse cx="68" cy="51" rx="3.5" ry="1.8" fill="#FCA5A5" fillOpacity="0.85" />

      {/* Happy Curved Smile */}
      <path
        d="M 44 51 Q 50 56 56 51"
        stroke="#FDE047"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Gentleman Golden Bowtie */}
      <path d="M 41 73 L 50 69 L 41 65 Z" fill="#F59E0B" />
      <path d="M 59 73 L 50 69 L 59 65 Z" fill="#F59E0B" />
      <circle cx="50" cy="69" r="3" fill="#D97706" />

      {/* Robot Torso */}
      <path
        d="M 36 75 C 36 73, 40 72, 50 72 C 60 72, 64 73, 64 75 L 68 87 C 68 89, 66 91, 62 91 L 38 91 C 34 91, 32 89, 32 87 Z"
        fill="#1D4ED8"
      />
      <rect x="44" y="78" width="12" height="6" rx="2" fill="#2563EB" />
      <circle cx="50" cy="81" r="1.5" fill="#F59E0B" />
    </svg>
  );
}

