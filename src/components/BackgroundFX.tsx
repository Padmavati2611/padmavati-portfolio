import React from 'react';

/**
 * Lightweight ambient background: animated gradient orbs, a subtle grid,
 * and a dotted texture. Pure CSS transforms so it stays GPU-friendly.
 */
export const BackgroundFX: React.FC = () => {
  return (
    <div className="fx-layer" aria-hidden="true">
      <div className="fx-grid" />
      <div className="fx-dots" />
      <div className="fx-orb fx-orb--amber" />
      <div className="fx-orb fx-orb--violet" />
      <div className="fx-orb fx-orb--sky" />
    </div>
  );
};
