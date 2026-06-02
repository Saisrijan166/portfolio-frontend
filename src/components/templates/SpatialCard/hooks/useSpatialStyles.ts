import { useEffect } from 'react';
import { SPATIAL_STYLE_ID } from '../constants';

const SPATIAL_CSS = `
  .custom-scroll::-webkit-scrollbar { width: 4px; }
  .custom-scroll::-webkit-scrollbar-track { background: transparent; }
  .custom-scroll::-webkit-scrollbar-thumb {
    background: var(--spatial-scrollbar-thumb);
    border-radius: 10px;
  }
  .custom-scroll-x::-webkit-scrollbar { display: none; }
  .custom-scroll-x { -ms-overflow-style: none; scrollbar-width: none; }
  @keyframes bounceX {
    0%, 100% { transform: translateX(0); }
    50%       { transform: translateX(5px); }
  }
  .animate-bounce-x { animation: bounceX 1.4s ease-in-out infinite; }
`;

export function useSpatialStyles(): void {
  useEffect(() => {
    if (document.getElementById(SPATIAL_STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = SPATIAL_STYLE_ID;
    style.innerHTML = SPATIAL_CSS;
    document.head.appendChild(style);
  }, []);
}
