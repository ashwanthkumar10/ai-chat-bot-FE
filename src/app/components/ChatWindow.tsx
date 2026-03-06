'use client';

import { useEffect, useRef } from 'react';
import Message from './Message';

interface ChatWindowProps {
  messages: any[];
  isLoading: boolean;
  error: string | null;
}

/* 
  LAYOUT STRATEGY
  ───────────────
  • Outer div  → full width + full height + scroll  (never touches content)
  • Inner div  → explicit max-width + auto margins  (centers everything)
  • px-10 gives the visible left/right breathing room inside the column
*/
export default function ChatWindow({ messages, isLoading, error }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    /* Scroll container — full viewport column */
    <div className="h-full overflow-y-auto scroll-smooth">

      {/* Centered content column — 768px max, horizontally centered */}
      <div
        style={{
          maxWidth: '768px',
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingTop: '2rem',
          paddingBottom: '1.5rem',
          paddingLeft: '2.5rem',
          paddingRight: '2.5rem',
        }}
      >
        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            ⚠ {error}
          </div>
        )}

        {messages.map((msg: any) => (
          <div key={msg.id} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <Message message={msg} />
          </div>
        ))}

        {/* Typing / wave loader */}
        {isLoading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 0 20px' }}>
            {/* Star icon */}
            <div style={{ flexShrink: 0, marginTop: '2px' }}>
              <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="url(#waveGrad)" />
                <defs>
                  <linearGradient id="waveGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4facfe" /><stop offset="1" stopColor="#00f2fe" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Wave dots */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: 'inline-block',
                    width: '9px',
                    height: '9px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #818cf8, #6366f1)',
                    boxShadow: '0 0 8px rgba(99,102,241,0.7)',
                    animation: 'waveBounce 1.4s ease-in-out infinite',
                    animationDelay: `${i * 180}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <style>{`
        @keyframes waveBounce {
          0%,  100% { transform: translateY(0px);   opacity: 0.3; }
          25%        { transform: translateY(-10px); opacity: 1;   }
          50%        { transform: translateY(0px);   opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}