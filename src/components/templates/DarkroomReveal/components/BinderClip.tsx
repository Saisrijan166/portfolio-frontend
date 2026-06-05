import React from 'react';

interface Props { className?: string; }

export function BinderClip({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 42 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#5a5048" />
          <stop offset="30%"  stopColor="#c0b09a" />
          <stop offset="55%"  stopColor="#a89880" />
          <stop offset="100%" stopColor="#504840" />
        </linearGradient>
        <linearGradient id="jawGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#b0a090" />
          <stop offset="40%"  stopColor="#484038" />
          <stop offset="100%" stopColor="#282018" />
        </linearGradient>
        <linearGradient id="wingGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#d0c0a8" />
          <stop offset="100%" stopColor="#686050" />
        </linearGradient>
      </defs>

      {/* Jaw / grip body */}
      <rect x="2" y="26" width="38" height="22" rx="2" fill="url(#jawGrad)" />
      <rect x="4" y="28" width="34" height="2" rx="1" fill="rgba(255,255,255,0.07)" />
      <rect x="2" y="44" width="38" height="2" rx="1" fill="rgba(0,0,0,0.35)" />

      {/* Arch */}
      <path
        d="M5 26 C5 15 10 5 21 3 C32 5 37 15 37 26"
        stroke="url(#bodyGrad)" strokeWidth="6"
        fill="none" strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Arch highlight */}
      <path
        d="M7 26 C7 16 12 7 21 5 C30 7 35 16 35 26"
        stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"
        fill="none" strokeLinecap="round"
      />

      {/* Left wing handle */}
      <path d="M5 26 L-5 11 L2 8 L10 26" fill="url(#wingGrad)" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
      <path d="M5 26 L-4 12 L1 9.5" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" fill="none" />

      {/* Right wing handle */}
      <path d="M37 26 L47 11 L40 8 L32 26" fill="url(#wingGrad)" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" />
      <path d="M37 26 L46 12 L41 9.5" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" fill="none" />

      {/* Jaw shine & shadow */}
      <rect x="4" y="27" width="34" height="1" rx="0.5" fill="rgba(255,255,255,0.09)" />
      <rect x="2" y="46" width="38" height="2" rx="1" fill="rgba(0,0,0,0.5)" />
    </svg>
  );
}
