import { useState, useEffect, useRef } from 'react';

interface MessageCardProps {
  isOpen: boolean;
  text: string;
}

export default function MessageCard({ isOpen, text }: MessageCardProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplayedText('');
    setIsTyping(false);

    if (!isOpen) return;

    setIsTyping(true);
    let i = 0;

    intervalRef.current = window.setInterval(() => {
      setDisplayedText((prev) => {
        if (i < text.length) {
          i++;
          return text.slice(0, i);
        } else {
          if (intervalRef.current) clearInterval(intervalRef.current);
          const closeTimer = window.setTimeout(() => setIsTyping(false), 500);
          timeoutRef.current = closeTimer;
          return prev;
        }
      });
    }, 30);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isOpen, text]);

  return (
    <div className={`message-wrapper ${isOpen ? 'open' : ''}`}>
      <div className="message-paper">
        <div className="message-content">
          {displayedText}
          {isTyping && <span className="cursor typing" />}
        </div>
      </div>
    </div>
  );
}
