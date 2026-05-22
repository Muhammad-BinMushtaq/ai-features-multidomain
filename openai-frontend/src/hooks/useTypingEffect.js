import { useEffect, useState } from 'react';

export function useTypingEffect(text, speed = 16) {
  const [visibleText, setVisibleText] = useState('');

  useEffect(() => {
    if (!text) {
      const reset = window.setTimeout(() => setVisibleText(''), 0);
      return () => window.clearTimeout(reset);
    }

    let index = 0;
    let intervalId;
    const reset = window.setTimeout(() => setVisibleText(''), 0);
    const start = window.setTimeout(() => {
      const step = Math.max(6, Math.ceil(text.length / 180));
      intervalId = window.setInterval(() => {
        index += step;
        setVisibleText(text.slice(0, index));
        if (index >= text.length) window.clearInterval(intervalId);
      }, speed);
    }, 1);

    return () => {
      window.clearTimeout(reset);
      window.clearTimeout(start);
      window.clearInterval(intervalId);
    };
  }, [speed, text]);

  return visibleText;
}
