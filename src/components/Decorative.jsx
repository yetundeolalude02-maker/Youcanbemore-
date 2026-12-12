import React from 'react';

// A restrained hand-drawn stroke, used sparingly as editorial punctuation.
export function Squiggle({ className = '' }) {
  return (
    <svg
      className={`squiggle ${className}`.trim()}
      viewBox="0 0 240 12"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 7C16 2 28 11 42 6.5S66 1 82 6.5 108 11 124 6.5 148 2 164 7 188 11 204 6.5 238 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Concentric contour lines give the forest hero depth without imagery.
export function HeroRings() {
  return (
    <svg
      className="hero__rings"
      viewBox="0 0 1440 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="rgba(252,247,237,0.075)" strokeWidth="1">
        <ellipse cx="720" cy="620" rx="190" ry="130" />
        <ellipse cx="720" cy="620" rx="280" ry="185" />
        <ellipse cx="720" cy="620" rx="370" ry="240" />
        <ellipse cx="720" cy="620" rx="460" ry="295" />
        <ellipse cx="720" cy="620" rx="550" ry="350" />
        <ellipse cx="720" cy="620" rx="640" ry="405" />
        <ellipse cx="720" cy="620" rx="730" ry="460" />
        <ellipse cx="720" cy="620" rx="820" ry="515" />
      </g>
      <circle cx="1120" cy="229" r="4" fill="#f54320" />
      <circle cx="1120" cy="229" r="10" fill="none" stroke="rgba(245,67,32,0.35)" strokeWidth="1" />
    </svg>
  );
}
