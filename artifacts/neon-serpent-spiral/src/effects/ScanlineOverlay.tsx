import React from 'react';

export const ScanlineOverlay = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden crt-scanlines mix-blend-overlay">
      <div className="w-full h-full opacity-10 bg-[radial-gradient(circle,transparent_50%,rgba(0,0,0,0.8)_150%)]"></div>
    </div>
  );
};
