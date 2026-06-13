export default function CrmCard({ data }) {
  const fields = [
    { label: 'Recommended Deal Stage', value: data.dealStage },
    { label: 'Suggested Pipeline', value: data.pipeline },
    { label: 'Next Task', value: data.nextTask },
    { label: 'CRM Routing Note', value: data.crmRouting },
    { label: 'Automation Suggestion', value: data.automationSuggestion },
  ];

  return (
    <div className="result-card full-width" id="crm-action-card">
      <div className="card-header">
        <div className="card-icon crm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        </div>
        <h3>CRM Action Card</h3>
      </div>

      <div className="crm-fields">
        {fields.map((field, i) => (
          <div key={field.label}>
            <div className="crm-field">
              <span className="crm-field-label">{field.label}</span>
              <span className="crm-field-value">{field.value}</span>
            </div>
            {i < fields.length - 1 && <div className="crm-divider" />}
          </div>
        ))}
      </div>
    </div>
  );
}
