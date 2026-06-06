import { useState, useCallback } from 'react';

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState('normal');

  const toggle = useCallback(() => setIsPlaying((prev) => !prev), []);

  return { isPlaying, toggle, speed, setSpeed };
}
