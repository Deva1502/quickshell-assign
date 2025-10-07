// src/hooks/useDebounce.js
import { useRef } from 'react';

export const useDebounce = (callback, delay = 300) => {
  const timeoutRef = useRef(null);

  const debounced = (...args) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => callback(...args), delay);
  };

  return debounced;
};
