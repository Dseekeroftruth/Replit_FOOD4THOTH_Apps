import React from 'react';

export const ScanlineOverlay = () => (
  <>
    <div className="fixed inset-0 pointer-events-none z-[5]"
      style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)',
        mixBlendMode: 'overlay',
      }} />
    <div className="fixed inset-0 pointer-events-none z-[5]"
      style={{
        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)',
      }} />
    <div className="fixed inset-0 pointer-events-none z-[5]"
      style={{ boxShadow: 'inset 0 0 60px rgba(0,0,0,0.4)' }} />
  </>
);
