import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Chat Assistant",
  description: "AI Chat Assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#0b0c14', color: '#fff', fontFamily: 'ui-sans-serif, system-ui, sans-serif', minHeight: '100vh' }}>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>

          {/* ── Header ── */}
          <header style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            backgroundColor: 'rgba(11,12,20,0.9)',
            backdropFilter: 'blur(12px)',
            position: 'sticky',
            top: 0,
            zIndex: 50,
            boxSizing: 'border-box',
          }}>
            {/* Left: Logo + Name */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* Purple circle with star */}
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6d28d9, #4f46e5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 20px rgba(109,40,217,0.5)',
                flexShrink: 0,
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                </svg>
              </div>
              <span style={{ fontSize: '17px', fontWeight: 700, color: '#c4b5fd', letterSpacing: '0.01em' }}>
                AI Chat Assistant
              </span>
            </div>

            {/* Right: Status + Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* Disconnected status */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <span style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  backgroundColor: '#ef4444',
                  boxShadow: '0 0 8px rgba(239,68,68,0.7)',
                  display: 'inline-block',
                }} />
                <span style={{ fontSize: '13px', color: '#9ca3af', fontWeight: 500 }}>Disconnected</span>
              </div>

              {/* New Chat button */}
              <button style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                backgroundColor: '#14151f',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#d1d5db',
                padding: '7px 16px',
                borderRadius: '999px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}>
                <span style={{ fontSize: '17px', lineHeight: 1, color: '#9ca3af', marginTop: '-1px' }}>+</span>
                New Chat
              </button>

              {/* Refresh button */}
              <button style={{
                width: '36px', height: '36px',
                borderRadius: '50%',
                backgroundColor: '#2d1a2e',
                border: '1px solid rgba(239,68,68,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                color: '#f87171',
                transition: 'background 0.2s',
              }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
            </div>
          </header>

          {/* ── Page content ── */}
          <main style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>{children}</main>
        </div>
      </body>
    </html>
  );
}