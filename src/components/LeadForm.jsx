import { BUSINESS_TYPES, BUDGET_RANGES, TIMELINES, DEMO_DATA } from '../constants';

export default function LeadForm({ formData, onChange, onSubmit, isLoading }) {
  const handleChange = (field) => (e) => {
    onChange({ ...formData, [field]: e.target.value });
  };

  const handleDemo = () => {
    onChange({ ...DEMO_DATA });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  const isValid =
    formData.fullName.trim() &&
    formData.businessType &&
    formData.primaryChallenge.trim() &&
    formData.budgetRange &&
    formData.timeline;

  return (
    <div className="form-section">
      <div className="form-header">
        <h2>
          <span className="step-badge">1</span>
          Lead Intake Form
        </h2>
        <button
          type="button"
          className="demo-btn"
          onClick={handleDemo}
          id="demo-autofill-button"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          See a Demo
        </button>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="fullName">
              Full Name <span className="required">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="e.g. Jane Doe"
              value={formData.fullName}
              onChange={handleChange('fullName')}
              required
            />
          </div>

          {/* Business Type & Budget Row */}
          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="businessType">
                Business Type <span className="required">*</span>
              </label>
              <select
                id="businessType"
                value={formData.businessType}
                onChange={handleChange('businessType')}
                required
              >
                <option value="">Select…</option>
                {BUSINESS_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="budgetRange">
                Budget Range <span className="required">*</span>
              </label>
              <select
                id="budgetRange"
                value={formData.budgetRange}
                onChange={handleChange('budgetRange')}
                required
              >
                <option value="">Select…</option>
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Primary Challenge */}
          <div className="form-group">
            <label htmlFor="primaryChallenge">
              Primary Challenge <span className="required">*</span>
            </label>
            <textarea
              id="primaryChallenge"
              placeholder="e.g. We're losing leads because follow-up is manual and slow"
              value={formData.primaryChallenge}
              onChange={handleChange('primaryChallenge')}
              required
            />
          </div>

          {/* Timeline */}
          <div className="form-group">
            <label htmlFor="timeline">
              Timeline <span className="required">*</span>
            </label>
            <select
              id="timeline"
              value={formData.timeline}
              onChange={handleChange('timeline')}
              required
            >
              <option value="">Select…</option>
              {TIMELINES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="submit-btn"
            disabled={!isValid || isLoading}
            id="qualify-lead-button"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            Qualify This Lead with AI
          </button>
        </div>
      </form>
    </div>
  );
}
