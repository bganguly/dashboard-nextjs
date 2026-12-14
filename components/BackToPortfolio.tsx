'use client';

import ThemeToggle from '@/components/ThemeToggle';

export default function BackToPortfolio() {
  function handleBack(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const url = 'https://bganguly.github.io/#nextjs_springboot';
    try {
      if (window.opener && !window.opener.closed) {
        window.opener.location.href = url;
        window.close();
        return;
      }
    } catch (_) {}
    window.location.href = url;
  }
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(15,15,19,0.9)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div
        style={{
          width: '100%',
          padding: '0 1.25rem',
          height: '3.5rem',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        <a
          href="https://bganguly.github.io/#nextjs_springboot"
          onClick={handleBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem',
            color: '#a1a1aa',
            textDecoration: 'none',
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#a1a1aa')}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M19 12H5M5 12l7-7M5 12l7 7" />
          </svg>
          <span className="hidden sm:inline">Portfolio</span>
        </a>
        <span
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            fontWeight: 600,
            fontSize: '0.9375rem',
            color: '#e2e4ef',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          Next.js Dashboard
        </span>
        <div style={{ marginLeft: 'auto' }}>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
