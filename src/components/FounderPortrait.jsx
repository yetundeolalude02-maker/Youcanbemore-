import React from 'react';

export default function FounderPortrait({ label }) {
  return (
    <div className="portrait-placeholder">
      <svg
        className="portrait-placeholder__icon"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="5" y="8" width="38" height="32" rx="3" />
        <circle cx="17" cy="19" r="3" />
        <path d="M8 33l10-9 7 6 6-5 9 8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="portrait-placeholder__label">{label}</span>
    </div>
  );
}
