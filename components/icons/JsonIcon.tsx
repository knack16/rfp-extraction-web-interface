
import React from 'react';

export const JsonIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 10v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M16 14v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2" />
    <path d="M8 10h8" />
    <path d="M8 14h8" />
  </svg>
);
