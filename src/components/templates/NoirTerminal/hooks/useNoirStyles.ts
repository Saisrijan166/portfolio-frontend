import { useEffect } from 'react';
import { NOIR_STYLES_ID, NOIR_CSS } from '../constants';

export function useNoirStyles() {
  useEffect(() => {
    if (!document.getElementById(NOIR_STYLES_ID)) {
      const style = document.createElement('style');
      style.id = NOIR_STYLES_ID;
      style.innerHTML = NOIR_CSS;
      document.head.appendChild(style);
    }
  }, []);
}
