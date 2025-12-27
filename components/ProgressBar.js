'use client';

import { useState, useEffect } from 'react';

export default function ProgressBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade in after 800ms
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`os-progress-wrapper ${isVisible ? 'show' : ''}`}>
      <div className="os-progress-header">
        <h3 className="os-progress-title">Building Something Extraordinary</h3>
      </div>

      <div className="os-progress-track">
        <div className="os-progress-bar"></div>
      </div>
    </div>
  );
}
