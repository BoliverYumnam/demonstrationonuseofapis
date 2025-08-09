import React from 'react';

export default function Loader({ size = 40 }) {
  const style = { width: size, height: size };
  return (
    <div className="loader" style={style} aria-hidden>
      <svg viewBox="0 0 50 50">
        <circle cx="25" cy="25" r="20" fill="none" strokeWidth="4" />
      </svg>
    </div>
  );
}
