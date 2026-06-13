export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="https://aiopsexpert.com" className="header-brand" target="_blank" rel="noopener noreferrer">
          <div className="header-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div>
            <div className="header-title">AI Lead Qualifier</div>
            <div className="header-subtitle">AI Ops Expert</div>
          </div>
        </a>
        <div className="header-badge">
          <span className="pulse-dot"></span>
          AI-Powered
        </div>
      </div>
    </header>
  );
}
