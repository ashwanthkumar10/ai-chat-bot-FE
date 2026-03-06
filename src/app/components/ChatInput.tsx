'use client';

import { useState, KeyboardEvent, useRef } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSendMessage, disabled }: ChatInputProps) {
  const [input, setInput] = useState('');
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
      if (textAreaRef.current) textAreaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    /*
      IMPORTANT: maxWidth and padding MUST match ChatWindow's inner div
      so the input bar aligns perfectly with the messages above it.
      ChatWindow uses: maxWidth 768px, px 40px (2.5rem)
    */
    <div
      style={{
        maxWidth: '768px',
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingLeft: '2.5rem',
        paddingRight: '2.5rem',
      }}
    >
      {/* Glow + input box */}
      <div className="relative group">
        {/* Soft outer glow */}
        <div className="absolute -inset-0.5 bg-indigo-500/10 rounded-[1.6rem] blur opacity-60 group-focus-within:opacity-100 transition duration-500" />

        <div className="relative flex items-center bg-[#0d0e18] rounded-[1.5rem] border border-white/8 shadow-2xl transition-all duration-300 focus-within:border-indigo-500/35 focus-within:bg-[#0f1120]">

          {/* Sparkle */}
          <div className="pl-4 flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="#818cf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
              </svg>
            </div>
          </div>

          {/* Textarea */}
          <textarea
            ref={textAreaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? 'Connecting…' : 'Ask me anything...'}
            disabled={disabled}
            rows={1}
            className="flex-1 bg-transparent placeholder-gray-600 px-4 py-[18px] resize-none focus:outline-none disabled:opacity-40 text-[15px] leading-relaxed"
            style={{ minHeight: '56px', maxHeight: '200px', color: '#ffffff', caretColor: '#ffffff', padding: '10px' }}
            onInput={(e) => {
              const t = e.target as HTMLTextAreaElement;
              t.style.height = 'auto';
              t.style.height = `${Math.min(t.scrollHeight, 200)}px`;
            }}
          />

          {/* Send button */}
          <div className="pr-3 flex-shrink-0">
            <button
              onClick={handleSend}
              disabled={!input.trim() || disabled}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${input.trim()
                  ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(79,70,229,0.5)] hover:bg-indigo-500'
                  : 'text-gray-600 cursor-not-allowed'
                }`}
            >
              <Send size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Keyboard hints */}
      <div className="mt-2.5 flex items-center justify-center gap-4 text-[10px] text-gray-600 font-medium tracking-wide uppercase">
        <div className="flex items-center gap-1.5">
          <kbd className="bg-[#161724] border border-white/5 px-1.5 py-0.5 rounded text-gray-500 normal-case font-sans text-[11px]">Enter</kbd>
          <span>to send</span>
        </div>
        <div className="w-px h-3 bg-white/5" />
        <div className="flex items-center gap-1.5">
          <kbd className="bg-[#161724] border border-white/5 px-1.5 py-0.5 rounded text-gray-500 normal-case font-sans text-[11px]">Shift+Enter</kbd>
          <span>for new line</span>
        </div>
      </div>
    </div>
  );
}