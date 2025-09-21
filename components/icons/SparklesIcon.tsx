
import React from 'react';

export const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9L12 18l1.9-5.8 5.8-1.9-5.8-1.9L12 3zM21 12l-1.9 5.8-5.8 1.9 5.8 1.9L21 21l1.9-5.8 5.8-1.9-5.8-1.9L21 12zM3 12l-1.9 5.8-5.8 1.9 5.8 1.9L3 21l1.9-5.8 5.8-1.9-5.8-1.9L3 12z"/>
  </svg>
);
