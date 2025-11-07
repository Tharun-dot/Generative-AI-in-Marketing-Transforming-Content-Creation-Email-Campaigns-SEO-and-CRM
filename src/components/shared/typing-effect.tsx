'use client';

import { useState, useEffect } from 'react';

type TypingEffectProps = {
  text: string;
  speed?: number;
};

export function TypingEffect({ text, speed = 50 }: TypingEffectProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [text, speed]);

  if (!isClient) {
    return null;
  }

  return <span>{displayedText}</span>;
}
