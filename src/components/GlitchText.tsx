import { useState, useEffect } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$%&<>/?\\|';

interface GlitchTextProps {
  text: string;
  visibleCharsCount?: number; // Скільки символів залишати стабільними з країв (за замовчуванням 2)
}

export default function GlitchText({ text, visibleCharsCount = 2 }: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            
            // Якщо це символи на початку або в кінці — залишаємо їх оригінальними
            if (index < visibleCharsCount || index >= text.length - visibleCharsCount) {
              return char;
            }
            
            // А всередині — постійно генеруємо рандомний глітч-символ
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
    }, 70); // Швидкість глітчу середньої частини

    return () => window.clearInterval(interval);
  }, [text, visibleCharsCount]);

  return <span className="glitch-surname">{displayText}</span>;
}