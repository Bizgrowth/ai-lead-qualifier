import { useState, useEffect } from 'react';

const STEPS = [
  'Analyzing lead data…',
  'Scoring qualification…',
  'Drafting personalized email…',
  'Building CRM action card…',
];

export default function LoadingState() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-section">
      <div className="loading-spinner">
        <div className="ring"></div>
        <div className="ring"></div>
        <div className="center-dot"></div>
      </div>
      <div className="loading-text">
        <h3>Qualifying your lead…</h3>
        <p>Our AI agent is analyzing the prospect's data</p>
      </div>
      <div className="loading-steps">
        {STEPS.map((step, i) => (
          <div
            key={step}
            className={`loading-step ${i < activeStep ? 'done' : i === activeStep ? 'active' : ''}`}
          >
            <span className="icon">
              {i < activeStep ? (
                <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : i === activeStep ? (
                <svg viewBox="0 0 20 20" width="16" height="16">
                  <circle cx="10" cy="10" r="4" fill="currentColor">
                    <animate
                      attributeName="opacity"
                      values="1;0.3;1"
                      dur="1.5s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" width="16" height="16">
                  <circle cx="10" cy="10" r="3" fill="currentColor" opacity="0.4" />
                </svg>
              )}
            </span>
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}
