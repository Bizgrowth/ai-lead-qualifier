import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LeadForm from './components/LeadForm';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import ResultsSection from './components/ResultsSection';
import Footer from './components/Footer';
import { qualifyLead } from './api';

const INITIAL_FORM = {
  fullName: '',
  businessType: '',
  primaryChallenge: '',
  budgetRange: '',
  timeline: '',
};

export default function App() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('form'); // 'form' | 'loading' | 'results' | 'error'
  const [results, setResults] = useState(null);

  const handleSubmit = async () => {
    setStatus('loading');
    setResults(null);

    try {
      const data = await qualifyLead(formData);
      setResults(data);
      setStatus('results');
    } catch (err) {
      console.error('Qualification error:', err);
      setStatus('error');
    }
  };

  const handleRetry = () => {
    handleSubmit();
  };

  const handleNewLead = () => {
    setFormData(INITIAL_FORM);
    setResults(null);
    setStatus('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Header />
      <Hero />

      <main className="main">
        {status === 'form' && (
          <LeadForm
            formData={formData}
            onChange={setFormData}
            onSubmit={handleSubmit}
            isLoading={false}
          />
        )}

        {status === 'loading' && <LoadingState />}

        {status === 'error' && <ErrorState onRetry={handleRetry} />}

        {status === 'results' && results && (
          <ResultsSection data={results} onNewLead={handleNewLead} />
        )}
      </main>

      <Footer />
    </div>
  );
}
