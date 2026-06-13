export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Integration Logos Bar */}
        <div className="footer-integrations">
          <span className="footer-integrations-label">Integrates With</span>
          <div className="footer-logos">
            {/* HubSpot */}
            <a
              href="https://www.hubspot.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-logo-link"
              id="hubspot-logo"
            >
              <div className="footer-logo-icon hubspot">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.58 11.09V7.92a2.12 2.12 0 0 0 1.24-1.92 2.16 2.16 0 0 0-2.16-2.16 2.16 2.16 0 0 0-2.16 2.16c0 .84.49 1.57 1.2 1.92v3.17a5.41 5.41 0 0 0-2.4 1.19l-6.4-4.98a2.02 2.02 0 0 0 .06-.47 2.06 2.06 0 0 0-2.06-2.06A2.06 2.06 0 0 0 2.84 6.83a2.06 2.06 0 0 0 2.06 2.06c.32 0 .62-.08.9-.2l6.28 4.89a5.43 5.43 0 0 0-.56 2.4 5.48 5.48 0 0 0 5.48 5.48 5.48 5.48 0 0 0 5.48-5.48 5.48 5.48 0 0 0-4.9-5.89zm-.92 8.7a2.82 2.82 0 0 1-2.82-2.82 2.82 2.82 0 0 1 2.82-2.82 2.82 2.82 0 0 1 2.82 2.82 2.82 2.82 0 0 1-2.82 2.82z"/>
                </svg>
              </div>
              <span className="footer-logo-name">HubSpot</span>
            </a>

            <div className="footer-logo-divider" />

            {/* GoHighLevel */}
            <a
              href="https://www.gohighlevel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-logo-link"
              id="gohighlevel-logo"
            >
              <div className="footer-logo-icon ghl">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <span className="footer-logo-name">GoHighLevel</span>
            </a>

            <div className="footer-logo-divider" />

            {/* Make.com */}
            <a
              href="https://www.make.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-logo-link"
              id="make-logo"
            >
              <div className="footer-logo-icon make">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="7" cy="12" r="3" />
                  <circle cx="17" cy="7" r="3" />
                  <circle cx="17" cy="17" r="3" />
                  <line x1="9.5" y1="11" x2="14.5" y2="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <line x1="9.5" y1="13" x2="14.5" y2="16" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </div>
              <span className="footer-logo-name">Make</span>
            </a>
          </div>
        </div>

        <div className="footer-divider-line" />

        {/* Brand Attribution */}
        <p className="footer-brand">
          Built by{' '}
          <a href="https://aiopsexpert.com" target="_blank" rel="noopener noreferrer">
            AI Ops Expert
          </a>{' '}
          — aiopsexpert.com
        </p>

        {/* CTA */}
        <a
          href="https://aiopsexpert.com"
          className="footer-cta"
          target="_blank"
          rel="noopener noreferrer"
          id="footer-cta-button"
        >
          Want this connected to HubSpot or GoHighLevel via Make? Book a free strategy call
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
