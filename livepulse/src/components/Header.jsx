import React from 'react';

export default function Header({ dark, onToggle }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="logo">LP</div>
        <div className="title">LivePulse</div>
      </div>

      <div className="controls">
        <button className="btn" onClick={onToggle} aria-pressed={dark}>
          {dark ? 'Dark' : 'Light'}
        </button>
      </div>
    </header>
  );
}
