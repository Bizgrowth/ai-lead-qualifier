export default function LeadScoreCard({ data }) {
  const { rating, score, reasoning } = data;
  const ratingClass = rating.toLowerCase();

  return (
    <div className="result-card" id="lead-score-card">
      <div className="card-header">
        <div className="card-icon score">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <h3>Lead Score</h3>
      </div>

      <div className="score-display">
        <div className={`score-circle ${ratingClass}`}>
          <span className="score-number">{score}</span>
          <span className="score-total">/10</span>
        </div>
        <div className="score-label-container">
          <div className={`score-rating ${ratingClass}`}>
            {ratingClass === 'hot' && '🔥'}{' '}
            {ratingClass === 'warm' && '☀️'}{' '}
            {ratingClass === 'cold' && '❄️'}{' '}
            {rating}
          </div>
          <p className="score-reasoning">{reasoning}</p>
        </div>
      </div>
    </div>
  );
}
