import ReactMarkdown from 'react-markdown';

export default function Message({ message }: { message: any }) {
  const isUser = message.role === 'user';

  /* ── USER bubble ──────────────────────────────────────────
     Right-aligned pill. The parent (ChatWindow inner div) already 
     has px-10 (40px) on both sides, so NO extra padding needed here.
     The bubble sits naturally against the right inner edge.
  ── */
  if (isUser) {
    return (
      <div className="flex justify-end mb-5">
        <div
          style={{
            maxWidth: '62%',
            backgroundColor: '#2a2b3d',
            color: '#f1f1f3',
            fontSize: '15px',
            lineHeight: '1.75',
            padding: '12px 18px',
            borderRadius: '20px',
            borderTopRightRadius: '5px',
            wordBreak: 'break-word',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
          }}
        >
          {message.content}
        </div>
      </div>
    );
  }

  /* ── ASSISTANT message ────────────────────────────────────
     Left-aligned with star icon. Starts at the left inner edge 
     (no extra indent needed — the parent px gives the margin).
  ── */
  return (
    <div className="flex items-start gap-4 mb-7 group">
      {/* Blue 4-point star */}
      <div className="flex-shrink-0" style={{ marginTop: '3px' }}>
        <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
          <path
            d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
            fill="url(#msg-star)"
          />
          <defs>
            <linearGradient id="msg-star" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4facfe" /><stop offset="1" stopColor="#00f2fe" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div
          className="message-content"
          style={{ fontSize: '15.5px', lineHeight: '1.8', color: '#e8e8ea' }}
        >
          <ReactMarkdown
            components={{
              p: ({ children }) => (
                <p style={{ marginBottom: '0.8em' }} className="last:mb-0">{children}</p>
              ),
              ul: ({ children }) => (
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.4em', marginBottom: '0.8em' }}>
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol style={{ listStyleType: 'decimal', paddingLeft: '1.4em', marginBottom: '0.8em' }}>
                  {children}
                </ol>
              ),
              li: ({ children }) => (
                <li style={{ marginBottom: '0.3em', color: '#d4d4d8' }}>{children}</li>
              ),
              strong: ({ children }) => (
                <strong style={{ color: '#fff', fontWeight: 600 }}>{children}</strong>
              ),
              em: ({ children }) => (
                <em style={{ color: '#a0a0aa', fontStyle: 'italic' }}>{children}</em>
              ),
              code: ({ children, className }) => {
                const isBlock = !!className;
                return isBlock ? (
                  <pre style={{
                    background: '#0d0e18',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '10px',
                    padding: '1em',
                    overflowX: 'auto',
                    margin: '0.8em 0',
                  }}>
                    <code style={{ fontSize: '13.5px', color: '#d4d4d4', fontFamily: 'monospace', lineHeight: 1.6 }}>
                      {children}
                    </code>
                  </pre>
                ) : (
                  <code style={{
                    background: 'rgba(255,255,255,0.08)',
                    color: '#a5b4fc',
                    fontSize: '13.5px',
                    padding: '2px 6px',
                    borderRadius: '5px',
                    fontFamily: 'monospace',
                  }}>
                    {children}
                  </code>
                );
              },
              h1: ({ children }) => <h1 style={{ fontSize: '1.3em', fontWeight: 700, color: '#fff', margin: '1em 0 0.4em' }}>{children}</h1>,
              h2: ({ children }) => <h2 style={{ fontSize: '1.15em', fontWeight: 700, color: '#fff', margin: '0.9em 0 0.4em' }}>{children}</h2>,
              h3: ({ children }) => <h3 style={{ fontSize: '1.05em', fontWeight: 600, color: '#fff', margin: '0.8em 0 0.3em' }}>{children}</h3>,
            }}
          >
            {message.content}
          </ReactMarkdown>
        </div>

        {/* Hover action buttons */}
        <div
          className="flex items-center gap-1.5 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          {[
            { label: '👍', title: 'Helpful' },
            { label: '👎', title: 'Not helpful' },
            { label: '🔄', title: 'Regenerate' },
          ].map(({ label, title }) => (
            <button key={title} title={title}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-sm text-gray-600 hover:text-gray-200 hover:bg-white/5 transition-all">
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}