'use client';

import { useState, useEffect } from 'react';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const HARDCODED_USER_ID = '81563af1-015f-4961-a26c-b2ada2c1c70e';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

const HEADER_H = 57; // px — keep in sync with header height

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => { initializeChat(); }, []);

  const initializeChat = async () => {
    try {
      const convRes = await axios.post(`${API_BASE_URL}/convo`, {
        user_id: HARDCODED_USER_ID,
        title: 'New Chat',
      });
      setConversationId(convRes.data.id);
    } catch {
      setError('Failed to connect to server.');
    } finally {
      setIsInitializing(false);
    }
  };

  const sendMessage = async (content: string) => {
    if (!conversationId || !content.trim()) return;
    const tempMsg: Message = {
      id: `temp-${Date.now()}`,
      role: 'user',
      content,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempMsg]);
    setIsLoading(true);
    setError(null);
    try {
      await axios.post(`${API_BASE_URL}/chat/`, { conversation_id: conversationId, message: content });
      const res = await axios.get(`${API_BASE_URL}/convo/${conversationId}/messages`);
      setMessages(res.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to send message');
      setMessages((prev) => prev.filter((m) => m.id !== tempMsg.id));
    } finally {
      setIsLoading(false);
    }
  };

  const pageStyle: React.CSSProperties = {
    height: `calc(100vh - ${HEADER_H}px)`,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  };

  /* ── Initializing ── */
  if (isInitializing) {
    return (
      <div style={{ ...pageStyle, alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px', height: '40px', border: '2px solid transparent',
            borderTopColor: '#6366f1', borderBottomColor: '#6366f1',
            borderRadius: '50%', animation: 'spin 0.8s linear infinite',
            margin: '0 auto 16px',
          }} />
          <p style={{ color: '#6b7280', fontSize: '14px' }}>Initializing chat…</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  /* ── Landing screen ── */
  if (messages.length === 0 && !isLoading && !error) {
    return (
      <div style={{ ...pageStyle, alignItems: 'center' }}>

        {/* Hero — vertically centered, grows to fill */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          padding: '0 24px',
        }}>

          {/* Chat bubble icon — purple gradient rounded square */}
          <div style={{ position: 'relative', marginBottom: '28px' }}>
            {/* Glow behind icon */}
            <div style={{
              position: 'absolute', inset: '-16px',
              background: 'radial-gradient(circle, rgba(109,40,217,0.2) 0%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(16px)',
            }} />
            <div style={{
              position: 'relative',
              width: '88px', height: '88px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, rgba(109,40,217,0.3), rgba(79,70,229,0.25))',
              border: '1px solid rgba(139,92,246,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(109,40,217,0.25)',
            }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
          </div>

          {/* Heading */}
          <h1 style={{
            fontSize: '42px',
            fontWeight: 800,
            textAlign: 'center',
            marginBottom: '12px',
            background: 'linear-gradient(90deg, #a5b4fc, #818cf8, #c084fc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1.2,
          }}>
            What can I help with?
          </h1>

          {/* Subtext */}
          <p style={{ color: '#9ca3af', fontSize: '15px', textAlign: 'center', marginBottom: '36px' }}>
            Ask me anything — I&apos;m here to help you think, write, and create.
          </p>

          {/* 2×2 feature grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            width: '100%',
            maxWidth: '560px',
          }}>
            {[
              { emoji: '💡', label: 'Explain a complex concept' },
              { emoji: '📝', label: 'Help me write something' },
              { emoji: '🔍', label: 'Research a topic for me' },
              { emoji: '💻', label: 'Debug my code' },
            ].map(({ emoji, label }) => (
              <button
                key={label}
                onClick={() => sendMessage(label)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  backgroundColor: '#14151f',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '14px',
                  padding: '14px 18px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'border-color 0.2s, background-color 0.2s',
                  color: '#fff',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(99,102,241,0.35)';
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#1a1b2e';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.06)';
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#14151f';
                }}
              >
                <span style={{ fontSize: '22px', flexShrink: 0 }}>{emoji}</span>
                <span style={{ fontSize: '14px', fontWeight: 500, color: '#e2e8f0' }}>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input pinned at bottom */}
        <div style={{ width: '100%', paddingBottom: '24px', paddingTop: '8px', flexShrink: 0 }}>
          <ChatInput onSendMessage={sendMessage} disabled={!conversationId} />
        </div>
      </div>
    );
  }

  /* ── Active chat screen ── */
  return (
    <div style={pageStyle}>
      {/* Scrollable messages */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <ChatWindow messages={messages} isLoading={isLoading} error={error} />
      </div>

      {/* Input bar pinned at bottom */}
      <div style={{
        flexShrink: 0,
        borderTop: '1px solid rgba(255,255,255,0.05)',
        backgroundColor: 'rgba(3,3,3,0.9)',
        backdropFilter: 'blur(12px)',
        padding: '16px 0',
      }}>
        <ChatInput onSendMessage={sendMessage} disabled={!conversationId || isLoading} />
      </div>
    </div>
  );
}