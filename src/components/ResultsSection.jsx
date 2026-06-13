import LeadScoreCard from './LeadScoreCard';
import EmailCard from './EmailCard';
import CrmCard from './CrmCard';

export default function ResultsSection({ data, onNewLead }) {
  return (
    <div className="results-section">
      <div className="results-header">
        <h2>
          <span className="step-badge">2</span>
          AI Qualification Results
        </h2>
        <button className="new-lead-btn" onClick={onNewLead} id="new-lead-button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Qualify Another Lead
        </button>
      </div>

      <div className="results-grid">
        <LeadScoreCard data={data.leadScore} />
        <EmailCard data={data.email} />
        <CrmCard data={data.crmAction} />
      </div>
    </div>
  );
}
