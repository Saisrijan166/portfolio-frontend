import { useState, useEffect } from 'react';
import { SID_LENGTH } from '../constants';

export function useSessionId() {
  const [sid, setSid] = useState('--------');
  useEffect(() => {
    setSid(Math.random().toString(36).substring(2, 2 + SID_LENGTH).toUpperCase());
  }, []);
  return sid;
}
